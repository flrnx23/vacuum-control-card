import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from "lit";
import { live } from "lit/directives/live.js";
import { normalizeConfig, parseAcknowledgementTimeout } from "./config";
import {
  booleanState,
  entityName,
  entityState,
  fireHassAction,
  fireMoreInfo,
  formatOperatingHours,
  formatRemaining,
  formatTimestamp,
  resolveEntityPicture,
  supportsFeature,
  VacuumFeature,
} from "./ha";
import { activityLabel, localize, taskLabel } from "./localize";
import {
  computeLayoutProfile,
  estimateCardHeight,
  usesSingleRow,
  type LayoutProfile,
} from "./layout";
import {
  buildViewModel,
  configuredEntityIds,
  hasKnownEntityState,
  hasRelevantChange,
  maintenanceLimits,
  maintenanceValue,
  normalizeRawState,
  usesOperatingHours,
} from "./state";
import { cardStyles } from "./styles";
import type {
  BinaryEntityConfig,
  DashboardActionConfig,
  HassEntity,
  HomeAssistant,
  MaintenanceItemConfig,
  NormalizedVacuumCardConfig,
  OverviewItem,
  ProgramConfig,
  RobotActivity,
  Severity,
  StatusAlert,
  TaskKind,
  VacuumCardConfig,
  VacuumViewModel,
} from "./types";

interface PreflightIssue {
  severity: Exclude<Severity, "ignore">;
  label: string;
}

interface ProgramConfirmation {
  kind: "program";
  program: ProgramConfig;
  index: number;
  openedActivity: RobotActivity;
  issues: PreflightIssue[];
}

interface ServiceConfirmation {
  kind: "service";
  title: string;
  text: string;
  confirmText: string;
  domain: string;
  service: string;
  entityId: string;
}

type ConfirmationState = ProgramConfirmation | ServiceConfirmation;

interface PendingProgram {
  token: number;
  configRevision: number;
  key: string;
  name: string;
  kind: TaskKind;
}

type Tone = StatusAlert["severity"] | "active" | "ok" | "neutral";

/** A tank of the dock, shown as a tile. */
interface DockTile {
  entityId: string;
  icon: string;
  label: string;
  value: string;
  tone: Tone;
}

interface DockStatus {
  icon: string;
  text: string;
  tone: Tone;
}

interface NoticeState {
  kind: "info" | "success" | "error";
  text: string;
}

const ACTIVE_ROBOT_STATES: readonly RobotActivity[] = [
  "cleaning",
  "paused",
  "returning",
];

// A short, deliberately non-zero safety window prevents the pointer-up or a
// repeated Enter key that opened a dialog from confirming it as well.
const CONFIRMATION_ARM_DELAY_MS = 400;

// Feedback disappears by itself; failures stay readable a little longer.
const NOTICE_DURATION_MS = 5_000;
const IMPORTANT_NOTICE_DURATION_MS = 10_000;

// Error states that carry no information beyond "there is an error".
const GENERIC_ERROR_STATES = new Set(["error", "on", "true", "problem"]);

// Sections that are shown as one continuous list of quiet rows.
const ROW_SECTIONS = new Set(["alerts", "dock", "details", "maintenance", "map", "diagnostics"]);

function programIcon(kind: TaskKind | undefined): string {
  switch (kind) {
    case "vacuum":
      return "mdi:vacuum";
    case "mop":
      return "mdi:water";
    case "combo":
      return "mdi:robot-vacuum";
    default:
      return "mdi:play";
  }
}

function severityIcon(severity: StatusAlert["severity"]): string {
  switch (severity) {
    case "critical":
      return "mdi:alert-circle";
    case "warning":
      return "mdi:alert";
    default:
      return "mdi:information-outline";
  }
}

const DOCK_TANKS = [
  { key: "clean_water_tank", icon: "mdi:water" },
  { key: "dirty_water_tank", icon: "mdi:water-opacity" },
  { key: "cleaning_solution", icon: "mdi:bottle-tonic-outline" },
] as const;

/** A number and its unit stay on one line, everything else may wrap. */
function keepUnits(text: string): string {
  return text.replace(/(\d) /gu, "$1\u00a0");
}

/** Restores the value and, through its input listener, the filled track. */
function resetRange(control: HTMLInputElement, value: number): void {
  control.value = String(value);
  control.dispatchEvent(new Event("input"));
}

function switchStateText(hass: HomeAssistant, entity: HassEntity, on: boolean): string {
  return booleanState(entity) === undefined
    ? entityState(hass, entity)
    : localize(hass, on ? "dock.on" : "dock.off");
}

function safeCssColor(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const color = value.trim();
  return /^(#[0-9a-f]{3,8}|[a-z]{3,20})$/iu.test(color) ? color : undefined;
}

function binaryConfig(
  value: string | BinaryEntityConfig | undefined,
): BinaryEntityConfig | undefined {
  if (typeof value === "string") return { entity: value, on_is: "unknown" };
  return value;
}

export class VacuumCard extends LitElement {
  public static override styles = cardStyles;

  public static override properties = {
    hass: { attribute: false },
    _confirmation: { state: true },
    _confirmationArmed: { state: true },
    _pendingProgram: { state: true },
    _programTransport: { state: true },
    _commandBusy: { state: true },
    _notice: { state: true },
    _confirmedProgramKind: { state: true },
    _mapOpen: { state: true },
    _failedPicture: { state: true },
    _programsOpen: { state: true },
  };

  public hass?: HomeAssistant;
  private _config: NormalizedVacuumCardConfig | undefined;
  private _entityIds: readonly string[] = [];
  private _confirmation: ConfirmationState | undefined;
  private _confirmationArmed = false;
  private _pendingProgram: PendingProgram | undefined;
  private _programTransport: PendingProgram | undefined;
  private _commandBusy = false;
  private _notice: NoticeState | undefined;
  private _confirmedProgramKind: TaskKind | undefined;
  private _mapOpen = false;
  private _failedPicture: string | undefined;
  private _programsOpen = false;
  private _pendingTimer: number | undefined;
  private _noticeTimer: number | undefined;
  private _confirmationArmTimer: number | undefined;
  private _confirmationSequence = 0;
  private _nextProgramToken = 0;
  private _configRevision = 0;
  private _acknowledgedProgramToken: number | undefined;
  private _dialogReturnFocus: HTMLElement | undefined;
  private _serviceRequestToken = 0;

  public static getConfigElement(): HTMLElement {
    return document.createElement("vacuum-control-card-editor");
  }

  public static getStubConfig(hass?: HomeAssistant): VacuumCardConfig {
    const entity = Object.keys(hass?.states ?? {}).find((id) => id.startsWith("vacuum."));
    return {
      type: "custom:vacuum-control-card",
      entity: entity ?? "vacuum.my_robot",
    };
  }

  public setConfig(config: VacuumCardConfig): void {
    const normalized = normalizeConfig(config);
    this._configRevision += 1;
    this._clearPendingTimer();
    this._pendingProgram = undefined;
    this._confirmedProgramKind = undefined;
    this._acknowledgedProgramToken = undefined;
    this._clearNotice();
    this._mapOpen = false;
    this._failedPicture = undefined;
    this._programsOpen = false;
    if (this._confirmation) this._closeConfirmation();
    this._config = normalized;
    this._entityIds = configuredEntityIds(normalized);
    this.requestUpdate();
  }

  public getCardSize(): number {
    if (!this._config) return 3;
    // One Masonry size unit is roughly 50 px.
    return Math.max(1, Math.ceil(estimateCardHeight(this._config) / 50));
  }

  public getGridOptions(): LayoutProfile {
    if (!this._config) {
      return { rows: 2, columns: 6, min_rows: 2, min_columns: 6 };
    }
    return computeLayoutProfile(this._config);
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    this._clearPendingTimer();
    this._clearConfirmationArmTimer();
    this._clearNotice();
    this._confirmationSequence += 1;
    this._serviceRequestToken += 1;
    this._confirmation = undefined;
    this._confirmationArmed = false;
    this._pendingProgram = undefined;
    this._programTransport = undefined;
    this._commandBusy = false;
    this._confirmedProgramKind = undefined;
    this._acknowledgedProgramToken = undefined;
    this._dialogReturnFocus = undefined;
    this._mapOpen = false;
    this._failedPicture = undefined;
    this._programsOpen = false;
  }

  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const previous = changed.get("hass");
    if (!previous || !this.hass || !this._config) return true;
    return hasRelevantChange(previous, this.hass, this._entityIds, this._config.entity);
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);
    this._setBackgroundInert(Boolean(this._confirmation));

    if ((changed as Map<PropertyKey, unknown>).has("_confirmation") && this._confirmation) {
      queueMicrotask(() => {
        this.renderRoot.querySelector<HTMLElement>("[data-dialog-cancel]")?.focus();
      });
    }

    if (!this.hass || !this._config) return;

    const model = buildViewModel(this.hass, this._config, this._confirmedProgramKind);

    const activeRequest = this._pendingProgram ?? this._programTransport;
    if (
      activeRequest &&
      activeRequest.configRevision === this._configRevision &&
      this._acknowledgedProgramToken !== activeRequest.token &&
      model.activity === "cleaning"
    ) {
      const pending = activeRequest;
      this._clearPendingTimer();
      if (this._pendingProgram?.token === pending.token) this._pendingProgram = undefined;
      this._acknowledgedProgramToken = pending.token;
      this._confirmedProgramKind = pending.kind;
      this._showNotice("success", localize(this.hass, "program.started", { name: pending.name }));
    }

    if (
      this._confirmedProgramKind &&
      !model.sessionActive &&
      !ACTIVE_ROBOT_STATES.includes(model.activity)
    ) {
      this._confirmedProgramKind = undefined;
    }

    if (changed.has("hass") && this._confirmation?.kind === "program") {
      const confirmation = this._confirmation;
      const issues = this._programPreflight(confirmation.program, model);
      if (
        confirmation.openedActivity !== model.activity ||
        !this._samePreflightIssues(confirmation.issues, issues)
      ) {
        this._openConfirmation(
          { ...confirmation, openedActivity: model.activity, issues },
          this._dialogReturnFocus,
        );
      }
    }
  }

  protected override render() {
    if (!this.hass || !this._config) return nothing;

    const model = buildViewModel(this.hass, this._config, this._confirmedProgramKind);
    const view = this._config.view;
    const singleRow = usesSingleRow(this._config);
    const groups = singleRow ? [] : this._sectionGroups(model);
    // A wide card puts the list next to the main content, but only if that
    // keeps the configured order of the sections.
    const columns = groups.length === 2 && !groups[0]!.rows && groups[1]!.rows ? 2 : 1;

    return html`
      <ha-card data-appearance=${this._config.appearance}>
        <div
          class="shell"
          data-view=${view}
          data-density=${this._config.density}
          data-appearance=${this._config.appearance}
          data-activity=${view === "dock" ? this._dockActivity(model) : model.activity}
          data-columns=${columns}
          data-single-row=${String(singleRow)}
          data-animation-intensity=${this._config.animations.intensity}
          data-reduced-motion=${this._config.animations.respect_reduced_motion ? "respect" : "ignore"}
        >
          ${this._renderHeader(model, singleRow)}
          ${this._config.configurationWarnings.map(
            (warning) => html`<div class="notice" data-kind="warning" role="status">
              ${localize(this.hass, `config.warning.${warning.code}`, { value: warning.value })}
            </div>`,
          )}
          ${this._notice
            ? html`<div
                class="notice feedback"
                data-kind=${this._notice.kind}
                role="status"
                aria-live="polite"
                tabindex="-1"
              >
                ${this._notice.text}
              </div>`
            : nothing}
          ${singleRow ? nothing : this._renderCriticalAlerts(model)}
          ${groups.map((group) =>
            html`<div class=${group.rows ? "rows" : "main"}>${group.content}</div>`)}
          ${this._renderConfirmation()}
        </div>
      </ha-card>
    `;
  }

  /** Renders the sections in order and joins neighbouring rows to one list. */
  private _sectionGroups(
    model: VacuumViewModel,
  ): Array<{ rows: boolean; content: TemplateResult[] }> {
    if (!this._config) return [];
    const visibleSections = this._visibleSections(this._config.view);
    const order: string[] = this._config.sections.order
      .filter((section) => visibleSections.has(section));
    // The tanks are the content of the dedicated dock card, so they come first.
    if (this._config.view === "dock" && order.includes("dock")) order.unshift("dock-tanks");
    if (this._config.alerts.enabled && !order.includes("alerts")) {
      const programsIndex = order.indexOf("programs");
      order.splice(programsIndex >= 0 ? programsIndex + 1 : 0, 0, "alerts");
    }

    const groups: Array<{ rows: boolean; content: TemplateResult[] }> = [];
    for (const section of order) {
      const content = this._renderSection(section, model);
      if (content === nothing) continue;
      const rows = ROW_SECTIONS.has(section);
      const last = groups.at(-1);
      if (last?.rows === rows) last.content.push(content as TemplateResult);
      else groups.push({ rows, content: [content as TemplateResult] });
    }
    return groups;
  }

  private _visibleSections(view: NormalizedVacuumCardConfig["view"]): Set<string> {
    const sections = view === "dock"
      ? new Set(["alerts", "dock", "maintenance", "diagnostics"])
      : view === "robot"
        ? new Set([
            "activity",
            "controls",
            "programs",
            "alerts",
            "details",
            "maintenance",
            "map",
            "diagnostics",
          ])
        : new Set(this._config?.sections.order ?? []);
    if (!this._config?.alerts.enabled) sections.delete("alerts");
    return sections;
  }

  private _renderHeader(model: VacuumViewModel, singleRow: boolean) {
    if (!this.hass || !this._config) return nothing;
    const dockView = this._config.view === "dock";
    const robotName = model.primary ? entityName(this.hass, model.primary) : undefined;
    const name = this._config.name ?? (dockView
      ? robotName
        ? localize(this.hass, "card.dock_name", { name: robotName })
        : localize(this.hass, "card.default_dock_name")
      : robotName ?? localize(this.hass, "card.default_name"));
    const reason = this._compactErrorReason(model);
    const status = reason ?? (singleRow
      ? this._singleRowStatus(model)
      : dockView
        ? this._dockStatus(model).text
        : this._robotHeaderStatus(model));
    const markAlert = singleRow ? this._singleRowAlert(model) : undefined;
    const tooltip = reason ? this._robotHeaderStatus(model) : status;
    const showBattery =
      !dockView && !singleRow && this._config.overview.items.includes("battery");
    const showProgress = singleRow && this._showProgress(model);
    const drying = dockView && model.dockActivities.includes("mop_drying");
    const target = dockView ? this._dockHeaderEntity(model) : model.primary && this._headerEntity(model);
    const tone = dockView ? this._dockStatus(model).tone : "neutral";
    const active = dockView
      ? drying
      : ["cleaning", "returning"].includes(model.activity);
    const mark = html`
      <ha-icon icon=${this._markIcon(model, dockView, drying)} aria-hidden="true"></ha-icon>
      <span class="mark-trail" aria-hidden="true"></span>
      ${markAlert
        ? html`<ha-icon
            class="mark-badge"
            icon=${severityIcon(markAlert.severity)}
            data-tone=${markAlert.severity}
            aria-hidden="true"
          ></ha-icon>`
        : nothing}
    `;

    return html`
      <header class="header">
        <div class="title-row">
          ${target
            ? html`<button
                class="robot-mark"
                data-kind=${dockView ? "dock" : "robot"}
                data-task=${model.taskKind}
                data-active=${String(active && this._animationsEnabled())}
                data-tone=${tone}
                title=${tooltip}
                aria-label=${`${name}: ${localize(this.hass, "action.more_info")}`}
                @click=${() => fireMoreInfo(this, target)}
              >${mark}</button>`
            : html`<div
                class="robot-mark"
                data-kind=${dockView ? "dock" : "robot"}
                data-task=${model.taskKind}
                data-active=${String(active && this._animationsEnabled())}
                data-tone=${tone}
                aria-hidden="true"
              >${mark}</div>`}
          <div class="title-copy">
            <h2 tabindex="-1">${name}</h2>
            <div class="status-line" title=${tooltip}>${status}</div>
          </div>
        </div>
        ${singleRow
          ? html`<div class="controls">${this._renderSingleRowControl(model)}</div>`
          : html`<div class="header-trailing">
              ${showBattery && model.battery !== undefined
                ? html`<div
                    class="battery"
                    data-charging=${String(model.charging)}
                    data-animated=${String(model.charging && this._animationsEnabled())}
                    data-low=${String(model.battery < 20)}
                    role="img"
                    title=${localize(this.hass, "metric.battery")}
                    aria-label=${`${localize(this.hass, "metric.battery")}: ${Math.round(model.battery)} %`}
                  >
                    <ha-icon
                      class="battery-icon"
                      icon=${this._batteryIcon(model.battery, model.charging)}
                      aria-hidden="true"
                    ></ha-icon>
                    <span class="battery-value">${Math.round(model.battery)} %</span>
                  </div>`
                : nothing}
              ${this._renderCompactStatusBadge(model)}
            </div>`}
        ${showProgress
          ? html`<progress
              class="edge-progress"
              max="100"
              .value=${model.progress!}
              aria-label=${localize(this.hass, "metric.progress")}
            ></progress>`
          : nothing}
      </header>
    `;
  }

  /** The symbol and the status line already show these states of the robot. */
  private _headerShowsAlert(alert: StatusAlert, model: VacuumViewModel): boolean {
    if (this._config?.view === "dock") return false;
    return (model.activity === "error" && alert.key === "vacuum_error") ||
      (model.activity === "offline" && alert.key === "robot_offline") ||
      (model.activity === "unavailable" &&
        ["robot_unavailable", "robot_offline"].includes(alert.key));
  }

  private _singleRowAlert(model: VacuumViewModel): StatusAlert | undefined {
    if (["error", "unavailable", "offline"].includes(model.activity)) return undefined;
    return this._visibleAlerts(model).find((alert) => alert.severity !== "info");
  }

  /** Compact cards have no room for "Error: …" in front of the reason. */
  private _compactErrorReason(model: VacuumViewModel): string | undefined {
    if (
      this._config?.density !== "compact" ||
      this._config.view === "dock" ||
      model.activity !== "error"
    ) return undefined;
    const alert = model.alerts.find((item) => item.key === "vacuum_error");
    const reason = alert && this._alertDetail(alert);
    return reason && !/^\d+$/u.test(reason) ? reason : undefined;
  }

  /** The title opens the robot, or the cause if the robot reports an error. */
  private _headerEntity(model: VacuumViewModel): string {
    const error = model.activity === "error"
      ? model.alerts.find((item) => item.key === "vacuum_error")?.entityId
      : undefined;
    return error ?? this._config!.entity;
  }

  private _animationsEnabled(): boolean {
    return Boolean(
      this._config?.animations.enabled && this._config.animations.intensity !== "none",
    );
  }

  private _showProgress(model: VacuumViewModel): boolean {
    return Boolean(
      model.sessionActive &&
      model.progress !== undefined &&
      this._config?.overview.items.includes("progress"),
    );
  }

  private _markIcon(model: VacuumViewModel, dockView: boolean, drying: boolean): string {
    if (this._config?.icon) return this._config.icon;
    if (dockView) return drying ? "mdi:fan" : "mdi:home-map-marker";
    if (model.activity === "error") return "mdi:robot-vacuum-alert";
    if (["unavailable", "offline"].includes(model.activity)) return "mdi:robot-vacuum-off";
    return "mdi:robot-vacuum";
  }

  private _robotHeaderStatus(model: VacuumViewModel): string {
    if (!this.hass || !this._config) return "";
    switch (model.activity) {
      case "charging":
        return model.battery !== undefined && model.battery >= 99.5
          ? localize(this.hass, "state.charged")
          : activityLabel(this.hass, model.activity);
      case "cleaning":
        return taskLabel(this.hass, model.taskKind);
      case "error": {
        const alert = model.alerts.find((item) => item.key === "vacuum_error");
        // The reason is only repeated here if no notice below shows it.
        const shownBelow = this._config.density !== "compact" &&
          this._criticalAlerts(model).some((item) => item === alert);
        const detail = alert && !shownBelow ? this._alertDetail(alert) : undefined;
        return detail
          ? localize(this.hass, "state.error_detail", { detail })
          : activityLabel(this.hass, model.activity);
      }
      case "unknown": {
        const { status } = this._config.entities;
        const source = [status ? this.hass.states[status] : undefined, model.primary]
          .find(hasKnownEntityState);
        return source && this._config.error_handling.show_raw_unknown_states
          ? localize(this.hass, "state.unknown_raw", { state: source.state })
          : activityLabel(this.hass, model.activity);
      }
      default:
        return activityLabel(this.hass, model.activity);
    }
  }

  /** One line: the state, followed by the reason to act or one value. */
  private _singleRowStatus(model: VacuumViewModel): string {
    const status = this._robotHeaderStatus(model);
    const alert = this._singleRowAlert(model);
    if (alert) return `${status} · ${this._alertSummary(alert)}`;
    const showBattery = this._config?.overview.items.includes("battery") &&
      !["error", "unavailable", "offline"].includes(model.activity);
    const value = this._showProgress(model)
      ? model.progress
      : showBattery ? model.battery : undefined;
    const detail = value === undefined ? undefined : `${Math.round(value)} %`;
    return detail ? `${status} · ${detail}` : status;
  }

  private _batteryIcon(level: number, charging: boolean): string {
    if (charging) return "mdi:battery-charging";
    if (level <= 10) return "mdi:battery-alert-variant-outline";
    if (level < 35) return "mdi:battery-low";
    if (level < 70) return "mdi:battery-medium";
    return "mdi:battery-high";
  }

  private _renderCompactStatusBadge(model: VacuumViewModel) {
    if (!this.hass || !this._config || this._config.density !== "compact") return nothing;
    const alerts = this._visibleAlerts(model)
      .filter((alert) => !this._headerShowsAlert(alert, model));
    const first = alerts[0];
    if (first) {
      const label = this._alertSummary(first);
      const countLabel = alerts.length > 1
        ? localize(this.hass, "compact.alert_count", { count: alerts.length })
        : label;
      return first.entityId
        ? html`<button
            class="compact-status-badge"
            data-severity=${first.severity}
            title=${countLabel}
            aria-label=${countLabel}
            @click=${() => fireMoreInfo(this, first.entityId!)}
          ><ha-icon icon=${severityIcon(first.severity)} aria-hidden="true"></ha-icon>${alerts.length > 1 ? alerts.length : nothing}</button>`
        : html`<span
            class="compact-status-badge"
            data-severity=${first.severity}
            role=${first.severity === "critical" ? "alert" : "status"}
            title=${countLabel}
            aria-label=${countLabel}
          ><ha-icon icon=${severityIcon(first.severity)} aria-hidden="true"></ha-icon>${alerts.length > 1 ? alerts.length : nothing}</span>`;
    }

    const dockActive = model.dockActivities.some(
      (activity) => !["idle", "error", "maintenance_required", "unknown"].includes(activity),
    );
    return dockActive && !this._config.sections.order.includes("dock")
      ? html`<span
          class="compact-status-badge"
          data-severity="info"
          role="status"
          title=${localize(this.hass, "compact.dock_active")}
          aria-label=${localize(this.hass, "compact.dock_active")}
        ><ha-icon
          icon=${model.dockActivities.includes("mop_drying") ? "mdi:fan" : "mdi:home-map-marker"}
          aria-hidden="true"
        ></ha-icon></span>`
      : nothing;
  }

  /** What the dock does or needs right now, most important first. */
  private _dockStatus(
    model: VacuumViewModel,
    { showWarnings = true, showActivity = true } = {},
  ): DockStatus {
    const dockView = this._config?.view === "dock";
    const alert = showWarnings ? this._directDockAlert(model) : undefined;
    if (alert) {
      return {
        icon: severityIcon(alert.severity),
        // The full reason of a critical problem is already shown further up.
        text: alert.severity === "critical" && !(dockView && this._config?.density === "compact")
          ? this._alertLabel(alert.key, alert.label)
          : this._alertSummary(alert),
        tone: alert.severity,
      };
    }
    const tiles = this._dockTiles();
    const problem = showWarnings && this._config?.alerts.enabled
      ? tiles.find((tile) => tile.tone === "warning")
      : undefined;
    if (problem) {
      return { icon: "mdi:alert", text: `${problem.label}: ${problem.value}`, tone: "warning" };
    }
    if (showActivity && model.dockActivities.includes("mop_drying")) {
      return {
        icon: "mdi:fan",
        text: [localize(this.hass, "dock.drying"), this._dryingRemaining()].filter(Boolean).join(" · "),
        tone: "active",
      };
    }
    const states = this._dockEntityIds()
      .map((entityId) => this.hass?.states[entityId]?.state.toLowerCase());
    if (!states.some((state) => state && !["unknown", "unavailable"].includes(state))) {
      const unknown = states.includes("unknown");
      return {
        icon: "mdi:help-circle-outline",
        text: localize(this.hass, unknown
          ? "dock.unknown"
          : dockView ? "dock.unavailable" : "common.unavailable"),
        tone: "neutral",
      };
    }
    const tanksOk = !dockView && this._config?.density !== "compact" && tiles.length > 0 && tiles.every((tile) => tile.tone === "ok");
    return {
      icon: "mdi:home-map-marker",
      text: localize(
        this.hass,
        dockView ? "dock.ready" : tanksOk ? "dock.status_tanks_ok" : "dock.status_ready",
      ),
      tone: "ok",
    };
  }

  /** The colors of the dock card follow the dock, not the robot. */
  private _dockActivity(model: VacuumViewModel): RobotActivity {
    return this._dockStatus(model).tone === "critical" ? "error" : "docked";
  }

  private _dockHeaderEntity(model: VacuumViewModel): string | undefined {
    const { error, mop_drying: drying } = this._config!.dock.entities;
    const id = this._directDockAlert(model)?.entityId ??
      (model.dockActivities.includes("mop_drying") ? drying : error ?? drying);
    return id && this.hass?.states[id] ? id : undefined;
  }

  private _renderSection(section: string, model: VacuumViewModel) {
    switch (section) {
      case "activity":
        return this._renderActivity(model);
      case "controls":
        return this._renderControls(model);
      case "programs":
        return this._renderPrograms(model);
      case "alerts":
        return this._renderAlerts(model);
      case "dock-tanks":
        return this._renderDockTanks();
      case "dock":
        return this._renderDock(model);
      case "details":
        return this._renderDetails(model);
      case "maintenance":
        return this._renderMaintenance(model);
      case "map":
        return this._renderMap(model);
      case "diagnostics":
        return this._renderDiagnostics();
      default:
        return nothing;
    }
  }

  private _renderActivity(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const metrics = this._config.overview.items
      .map((item) => this._renderOverviewMetric(item, model))
      .filter((metric) => metric !== nothing);
    const showProgress = this._showProgress(model);
    const picture = this._liveMapPicture(model);
    if (!showProgress && metrics.length === 0 && !picture) return nothing;

    const label = localize(
      this.hass,
      model.sessionActive ? "section.activity" : "section.last_cleaning",
    );
    const progress = showProgress
      ? html`<div class="progress-row">
          <progress
            max="100"
            .value=${model.progress!}
            aria-label=${localize(this.hass, "metric.progress")}
          ></progress>
          <span class="progress-value">${Math.round(model.progress!)} %</span>
        </div>`
      : nothing;

    return html`
      <section
        class="activity"
        data-section="activity"
        data-session-active=${String(model.sessionActive)}
        aria-label=${label}
      >
        ${picture
          ? html`<button
              class="map-live"
              aria-label=${`${localize(this.hass, "section.map")}: ${localize(this.hass, "action.more_info")}`}
              @click=${() => fireMoreInfo(this, this._config!.entities.map!)}
            >${this._mapImage(picture, "")}</button>`
          : nothing}
        ${progress}
        ${metrics.length > 0
          ? html`<div class="metrics">
              ${model.sessionActive || this._config.density === "compact"
                ? nothing
                : html`<span class="metrics-title">
                    <ha-icon class="row-icon" icon="mdi:history" aria-hidden="true"></ha-icon>
                    <span>${label}</span>
                  </span>`}
              <div class="metric-list">${metrics}</div>
            </div>`
          : nothing}
      </section>
    `;
  }

  private _renderOverviewMetric(item: OverviewItem, model: VacuumViewModel) {
    if (!this.hass || (item !== "area" && item !== "duration")) return nothing;
    const entity = model[item];
    if (!entity) return nothing;
    const label = localize(this.hass, `metric.${item}`);
    const value = entityState(this.hass, entity);
    return html`<button
      class="metric metric-button"
      aria-label=${`${label}: ${value}. ${localize(this.hass, "action.more_info")}`}
      @click=${() => fireMoreInfo(this, entity.entity_id)}
    >
      <span class="metric-value">${value}</span>
      <span class="metric-label">${label}</span>
    </button>`;
  }

  private _supportsControl(
    model: VacuumViewModel,
    setting: boolean | "auto",
    feature: number,
  ): boolean {
    return setting === true || (setting === "auto" && supportsFeature(model.primary, feature));
  }

  private _controlsDisabled(model: VacuumViewModel): boolean {
    return this._commandBusy || this._programBusy() || model.activity === "unavailable";
  }

  private _renderControls(model: VacuumViewModel) {
    if (!this.hass || !this._config || !model.primary) return nothing;
    const controls = this._config.controls;
    const disabled = this._controlsDisabled(model);
    const programsVisible =
      this._config.sections.order.includes("programs") &&
      this._visibleSections(this._config.view).has("programs");
    const offerProgramChooser =
      this._config.programs.items.some((program) => !program.hidden) &&
      !programsVisible &&
      this._config.density !== "compact" &&
      ["idle", "docked", "charging"].includes(model.activity);
    const programsOpen = offerProgramChooser && this._programsOpen;
    const main = offerProgramChooser
      ? html`<button
          class="primary"
          title=${localize(this.hass, programsOpen ? "action.programs_close" : "action.programs")}
          aria-expanded=${String(programsOpen)}
          ?disabled=${disabled}
          @click=${this._togglePrograms}
        >
          ${this._controlContent(
            programsOpen ? "mdi:close" : "mdi:playlist-play",
            localize(this.hass, programsOpen ? "action.programs_close" : "action.programs"),
          )}
        </button>`
      : this._renderMainControl(model);

    // Only actions that have an effect right now are offered.
    // An unknown state may well be a moving robot, so it can still be stopped.
    const canStop = [...ACTIVE_ROBOT_STATES, "unknown"].includes(model.activity) &&
      this._supportsControl(model, controls.stop, VacuumFeature.STOP);
    const canReturn = !["docked", "charging", "returning"].includes(model.activity) &&
      this._supportsControl(model, controls.return_home, VacuumFeature.RETURN_HOME);
    const canLocate = this._supportsControl(model, controls.locate, VacuumFeature.LOCATE);
    if (main === nothing && !canStop && !canReturn && !canLocate) return nothing;

    return html`
      <section
        class="section"
        data-section="controls"
        aria-label=${localize(this.hass, "section.controls")}
      >
        <div class="controls">
          ${main === nothing ? nothing : html`<div class="control-main">${main}</div>`}
          ${canStop
            ? this._renderSecondaryControl("mdi:stop", "action.stop", disabled, (target) =>
                this._requestStop(model, target))
            : nothing}
          ${canReturn
            ? this._renderSecondaryControl("mdi:home-map-marker", "action.return", disabled, (target) =>
                this._requestReturn(model, target))
            : nothing}
          ${canLocate
            ? this._renderSecondaryControl("mdi:crosshairs-gps", "action.locate", disabled, () =>
                void this._executeVacuum("locate"))
            : nothing}
        </div>
      </section>
      ${programsOpen ? this._renderPrograms(model) : nothing}
    `;
  }

  /** Pause, resume or start, depending on what the robot is doing. */
  private _renderMainControl(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const setting = this._config.controls.start_pause;
    const pause = model.activity === "cleaning" &&
      this._supportsControl(model, setting, VacuumFeature.PAUSE);
    if (!pause && !this._supportsControl(model, setting, VacuumFeature.START)) return nothing;
    const label = localize(
      this.hass,
      pause ? "action.pause" : model.activity === "paused" ? "action.resume" : "action.start",
    );
    return html`<button
      class="primary"
      title=${label}
      ?disabled=${this._controlsDisabled(model)}
      @click=${() => this._executeVacuum(pause ? "pause" : "start")}
    >${this._controlContent(pause ? "mdi:pause" : "mdi:play", label)}</button>`;
  }

  private _renderSecondaryControl(
    icon: string,
    labelKey: string,
    disabled: boolean,
    action: (target: HTMLElement) => void,
  ) {
    const label = localize(this.hass, labelKey);
    return html`<button
      class="secondary"
      title=${label}
      ?disabled=${disabled}
      @click=${(event: MouseEvent) => action(event.currentTarget as HTMLElement)}
    >${this._controlContent(icon, label)}</button>`;
  }

  private _renderSingleRowControl(model: VacuumViewModel) {
    if (!this._config || !model.primary || !this._config.sections.order.includes("controls")) {
      return nothing;
    }
    return this._renderMainControl(model);
  }

  private _controlContent(icon: string, label: string) {
    return html`<ha-icon class="control-icon" icon=${icon} aria-hidden="true"></ha-icon><span class="control-text">${label}</span>`;
  }

  private _togglePrograms = async (): Promise<void> => {
    this._programsOpen = !this._programsOpen;
    if (!this._programsOpen) return;
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLElement>("#vc-programs button:not(:disabled)")?.focus();
  };

  private _requestStop(model: VacuumViewModel, returnFocus?: HTMLElement): void {
    if (!this.hass || !this._config) return;
    if (ACTIVE_ROBOT_STATES.includes(model.activity) && this._config.controls.confirm_stop_while_active) {
      this._openConfirmation({
        kind: "service",
        title: localize(this.hass, "confirm.stop_title"),
        text: localize(this.hass, "confirm.stop_text"),
        confirmText: localize(this.hass, "action.stop"),
        domain: "vacuum",
        service: "stop",
        entityId: this._config.entity,
      }, returnFocus);
      return;
    }
    void this._executeVacuum("stop");
  }

  private _requestReturn(model: VacuumViewModel, returnFocus?: HTMLElement): void {
    if (!this.hass || !this._config) return;
    if (ACTIVE_ROBOT_STATES.includes(model.activity) && this._config.controls.confirm_return_while_active) {
      this._openConfirmation({
        kind: "service",
        title: localize(this.hass, "confirm.return_title"),
        text: localize(this.hass, "confirm.return_text"),
        confirmText: localize(this.hass, "action.return"),
        domain: "vacuum",
        service: "return_to_base",
        entityId: this._config.entity,
      }, returnFocus);
      return;
    }
    void this._executeVacuum("return_to_base");
  }

  private async _executeVacuum(service: string): Promise<void> {
    if (!this.hass || !this._config || this._commandBusy) return;
    await this._executeService("vacuum", service, this._config.entity);
  }

  private async _executeService(domain: string, service: string, entityId: string): Promise<void> {
    if (!this.hass || this._writeBusy()) return;
    const hass = this.hass;
    const token = ++this._serviceRequestToken;
    this._commandBusy = true;
    try {
      await hass.callService(domain, service, {}, { entity_id: entityId });
      if (token !== this._serviceRequestToken) return;
      this._showNotice("info", localize(hass, "command.sent"));
    } catch {
      if (token !== this._serviceRequestToken) return;
      this._showNotice("error", localize(hass, "command.failed"));
    } finally {
      if (token === this._serviceRequestToken) this._commandBusy = false;
    }
  }

  private _renderPrograms(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const programs = this._config.programs.items.filter((program) => !program.hidden);
    if (programs.length === 0) return nothing;
    // No program can start now. Compact cards keep their fixed grid rows.
    if (
      this._config.density !== "compact" &&
      [...ACTIVE_ROBOT_STATES, "error", "unavailable", "offline"].includes(model.activity)
    ) return nothing;

    return html`
      <section class="section" data-section="programs" id="vc-programs" aria-labelledby="vc-programs-title">
        <div class="section-heading"><h3 id="vc-programs-title">${localize(this.hass, "section.programs")}</h3></div>
        <div class="program-grid">
          ${programs.map((program, index) => {
            const name = this._programName(program, index);
            const entity = program.entity ? this.hass?.states[program.entity] : undefined;
            // Button entities are stateless and may legitimately report
            // `unknown` before their first press. Only a missing entity or the
            // explicit HA state `unavailable` blocks execution.
            const unavailable = Boolean(program.entity && (!entity || entity.state === "unavailable"));
            const color = safeCssColor(program.color);
            const statusId = `vc-program-status-${index}`;
            return html`<button
              class="program"
              style=${color ? `--program-color:${color}` : ""}
              ?disabled=${this._writeBusy()}
              aria-disabled=${unavailable ? "true" : "false"}
              aria-describedby=${unavailable ? statusId : nothing}
              aria-label=${name}
              title=${unavailable ? localize(this.hass, "program.unavailable") : name}
              @click=${(event: MouseEvent) =>
                this._openProgram(program, index, event.currentTarget as HTMLElement)}
            >
              <span class="program-icon" aria-hidden="true">
                <ha-icon icon=${program.icon ?? programIcon(program.kind)}></ha-icon>
              </span>
              <span class="program-copy">
                <span class="program-name">${name}</span>
                ${program.description
                  ? html`<span class="program-description">${program.description}</span>`
                  : nothing}
                ${unavailable
                  ? html`<span class="program-status" id=${statusId}>
                      ${localize(this.hass, "program.unavailable")}
                    </span>`
                  : nothing}
              </span>
            </button>`;
          })}
        </div>
      </section>
    `;
  }

  private _programName(program: ProgramConfig, index: number): string {
    if (program.name) return program.name;
    const state = program.entity && this.hass ? this.hass.states[program.entity] : undefined;
    if (state && this.hass) return entityName(this.hass, state);
    return `${localize(this.hass, "section.programs")} ${index + 1}`;
  }

  private _openProgram(program: ProgramConfig, index: number, returnFocus?: HTMLElement): void {
    if (!this.hass || !this._config || this._writeBusy()) return;
    const model = buildViewModel(this.hass, this._config, this._confirmedProgramKind);
    this._openConfirmation({
      kind: "program",
      program,
      index,
      openedActivity: model.activity,
      issues: this._programPreflight(program, model),
    }, returnFocus);
  }

  private _programPreflight(program: ProgramConfig, model: VacuumViewModel): PreflightIssue[] {
    if (!this.hass || !this._config) return [];
    const issues: PreflightIssue[] = [];

    if (["cleaning", "paused", "returning", "error", "unavailable", "offline", "unknown"].includes(model.activity)) {
      issues.push({ severity: "block", label: localize(this.hass, "program.busy") });
    }

    if (program.entity) {
      const entity = this.hass.states[program.entity];
      if (!entity || entity.state.toLowerCase() === "unavailable") {
        issues.push({ severity: "block", label: localize(this.hass, "program.unavailable") });
      }
    }

    for (const requirement of program.requires ?? []) {
      const severity = requirement.severity ?? "warn";
      if (severity === "ignore") continue;
      const entityId = this._config.entities[requirement.condition];
      const entity = entityId ? this.hass.states[entityId] : undefined;
      const matches = this._requirementMatches(entity, requirement.expected);
      if (!matches) {
        const label =
          requirement.message ??
          localize(this.hass, "program.requirement_failed", {
            name: entity ? entityName(this.hass, entity) : String(requirement.condition),
          });
        issues.push({ severity, label });
      }
    }
    return issues;
  }

  private _requirementMatches(entity: HassEntity | undefined, expected: boolean | string | number): boolean {
    if (!entity || ["unknown", "unavailable"].includes(entity.state.toLowerCase())) return false;
    if (typeof expected === "boolean") return booleanState(entity) === expected;
    if (typeof expected === "number") return Number(entity.state) === expected;
    return entity.state.toLowerCase() === expected.toLowerCase();
  }

  private _samePreflightIssues(left: PreflightIssue[], right: PreflightIssue[]): boolean {
    return left.length === right.length && left.every(
      (issue, index) =>
        issue.severity === right[index]?.severity && issue.label === right[index]?.label,
    );
  }

  private async _performProgram(confirmation: ProgramConfirmation): Promise<void> {
    if (!this.hass || !this._config || this._writeBusy()) return;

    // Never trust the view model captured by the render that opened the
    // dialog. Home Assistant may have delivered a newer state in the
    // meantime, so preflight is repeated against the current hass object
    // immediately before any side effect.
    const hass = this.hass;
    const config = this._config;
    const model = buildViewModel(hass, config, this._confirmedProgramKind);
    const issues = this._programPreflight(confirmation.program, model);
    if (!this._samePreflightIssues(confirmation.issues, issues)) {
      this._openConfirmation(
        { ...confirmation, openedActivity: model.activity, issues },
        this._dialogReturnFocus,
      );
      return;
    }
    if (issues.some((issue) => issue.severity === "block")) {
      this._openConfirmation({ ...confirmation, issues }, this._dialogReturnFocus);
      return;
    }

    const program = confirmation.program;
    const name = this._programName(program, confirmation.index);
    const key = program.entity ?? `${confirmation.index}:${name}`;
    const request: PendingProgram = {
      token: ++this._nextProgramToken,
      configRevision: this._configRevision,
      key,
      name,
      kind: program.kind ?? "unknown",
    };
    this._closeConfirmation();
    this._programsOpen = false;
    this._programTransport = request;
    this._pendingProgram = request;
    // Stays until the start is confirmed, fails or times out.
    this._showNotice("info", localize(hass, "program.sent", { name }), null);
    this._startPendingTimer(request.token);

    try {
      if (program.entity) {
        await hass.callService("button", "press", {}, { entity_id: program.entity });
      } else if (program.action) {
        const action: DashboardActionConfig = { ...program.action };
        delete action.confirmation;
        fireHassAction(this, action, config.entity);
      }
    } catch {
      // A result only owns state with its own token. This prevents a late
      // rejection from an older request from clearing or relabelling a newer
      // request.
      if (this._programTransport?.token !== request.token) return;
      this._programTransport = undefined;
      if (request.configRevision !== this._configRevision) return;
      if (this._acknowledgedProgramToken === request.token) return;
      if (this._pendingProgram?.token === request.token) {
        this._clearPendingTimer();
        this._pendingProgram = undefined;
      }
      this._showNotice("error", localize(hass, "program.failed", { name }));
      return;
    }

    if (this._programTransport?.token === request.token) {
      this._programTransport = undefined;
    }
  }

  private _startPendingTimer(token: number): void {
    if (!this._config || !this._pendingProgram) return;
    this._clearPendingTimer();
    const timeout = parseAcknowledgementTimeout(this._config.programs.acknowledgement_timeout);
    this._pendingTimer = window.setTimeout(() => {
      if (this._pendingProgram?.token !== token) return;
      const pending = this._pendingProgram;
      this._pendingProgram = undefined;
      this._showNotice(
        "info",
        localize(this.hass, "program.unconfirmed", { name: pending.name }),
        IMPORTANT_NOTICE_DURATION_MS,
      );
      this._pendingTimer = undefined;
    }, timeout);
  }

  private _clearPendingTimer(): void {
    if (this._pendingTimer !== undefined) {
      window.clearTimeout(this._pendingTimer);
      this._pendingTimer = undefined;
    }
  }

  /** Shows feedback for an action. A `null` duration keeps it until replaced. */
  private _showNotice(
    kind: NoticeState["kind"],
    text: string,
    duration: number | null = kind === "error" ? IMPORTANT_NOTICE_DURATION_MS : NOTICE_DURATION_MS,
  ): void {
    this._clearNotice();
    this._notice = { kind, text };
    if (duration === null) return;
    this._noticeTimer = window.setTimeout(() => {
      // Keep keyboard focus inside the card when the focused notice goes away.
      const focused = this.shadowRoot?.activeElement?.classList.contains("feedback");
      this._clearNotice();
      if (focused) this.renderRoot.querySelector<HTMLElement>(".header h2")?.focus();
    }, duration);
  }

  private _clearNotice(): void {
    window.clearTimeout(this._noticeTimer);
    this._noticeTimer = undefined;
    this._notice = undefined;
  }

  private _programBusy(): boolean {
    return Boolean(this._pendingProgram || this._programTransport);
  }

  private _writeBusy(): boolean {
    return this._commandBusy || this._programBusy();
  }

  /** Critical notices come first, independent of the configured order. */
  private _renderCriticalAlerts(model: VacuumViewModel) {
    // Compact cards surface notices in the header badge instead, so their grid
    // height never jumps when one appears.
    if (!this.hass || !this._config || this._config.density === "compact") return nothing;
    const alerts = this._criticalAlerts(model);
    if (alerts.length === 0) return nothing;
    return html`
      <section
        class="critical-alerts"
        data-section="alerts"
        aria-label=${localize(this.hass, "section.alerts")}
      >${alerts.map((alert) => this._renderCriticalAlert(alert))}</section>
    `;
  }

  private _criticalAlerts(model: VacuumViewModel): StatusAlert[] {
    return this._listedAlerts(model).filter(
      (alert) => alert.severity === "critical" && !alert.key.startsWith("maintenance:"),
    );
  }

  /** Everything that is worth knowing but does not stop the robot. */
  private _renderAlerts(model: VacuumViewModel) {
    if (!this.hass || !this._config || this._config.density === "compact") return nothing;
    const alerts = this._listedAlerts(model);
    const maintenance = alerts.filter((alert) => alert.key.startsWith("maintenance:"));
    const direct = alerts.filter(
      (alert) => alert.severity !== "critical" && !maintenance.includes(alert),
    );
    if (maintenance.length === 0 && direct.length === 0) return nothing;
    return html`
      <section data-section="alerts" aria-label=${localize(this.hass, "section.alerts")}>
        ${direct.map((alert) => this._renderAlertRow(
          alert,
          severityIcon(alert.severity),
          this._alertTexts(alert),
        ))}
        ${maintenance.length > 0
          ? this._renderAlertRow(
              this._mostUrgent(maintenance),
              "mdi:wrench-clock",
              this._maintenanceSummary(maintenance),
              "maintenance-alert",
            )
          : nothing}
      </section>
    `;
  }

  /** Notices that no other visible row of the card already shows. */
  private _listedAlerts(model: VacuumViewModel): StatusAlert[] {
    const shownByDock = this._dockRowAlert(model);
    const tanks = this._config?.view === "dock" && this._visibleSections("dock").has("dock")
      ? this._dockTiles().map((tile) => tile.entityId)
      : [];
    return this._visibleAlerts(model).filter((alert) =>
      !this._shownByMaintenance(alert) &&
      (alert.severity === "critical" ||
        (alert !== shownByDock && !tanks.includes(alert.entityId ?? ""))));
  }

  private _alertTexts(alert: StatusAlert): { title: string; detail: string | undefined } {
    const label = this._alertLabel(alert.key, alert.label);
    const detail = this._alertDetail(alert);
    // The reason is what the user has to act on. A bare error code only makes
    // sense next to its label.
    return detail !== undefined && !/^\d+$/u.test(detail)
      ? { title: detail, detail: label }
      : { title: label, detail };
  }

  private _renderCriticalAlert(alert: StatusAlert) {
    if (!this.hass) return nothing;
    const { title, detail } = this._alertTexts(alert);
    const entity = alert.entityId ? this.hass.states[alert.entityId] : undefined;
    const time = formatTimestamp(this.hass, entity?.last_changed);
    const since = time && localize(this.hass, "alert.since", { time });
    const content = html`
      <ha-icon class="alert-icon" icon=${severityIcon(alert.severity)} aria-hidden="true"></ha-icon>
      <span class="alert-copy">
        <span class="alert-title">${title}</span>
        ${detail || since
          ? html`<span class="alert-detail">${[detail, since].filter(Boolean).join(" · ")}</span>`
          : nothing}
      </span>
    `;
    return html`<div class="alert" data-severity=${alert.severity} role="alert">
      ${alert.entityId
        ? html`<button
            class="alert-box"
            title=${localize(this.hass, "action.more_info")}
            @click=${() => fireMoreInfo(this, alert.entityId!)}
          >${content}${this._chevron()}</button>`
        : html`<div class="alert-box">${content}</div>`}
    </div>`;
  }

  private _renderAlertRow(
    alert: StatusAlert,
    icon: string,
    { title, detail }: { title: string; detail: string | undefined },
    className = "",
  ) {
    const content = this._rowContent(icon, title, detail, alert.severity);
    return html`<div
      class=${`alert ${className}`.trim()}
      data-severity=${alert.severity}
      role=${alert.severity === "critical" ? "alert" : "status"}
    >
      ${alert.entityId
        ? html`<button
            class="row"
            title=${localize(this.hass, "action.more_info")}
            @click=${() => fireMoreInfo(this, alert.entityId!)}
          >${content}${this._chevron()}</button>`
        : html`<div class="row">${content}</div>`}
    </div>`;
  }

  private _rowContent(
    icon: string,
    title: string,
    detail?: string,
    tone: Tone = "neutral",
  ) {
    return html`<ha-icon
        class="row-icon"
        icon=${icon}
        data-tone=${tone}
        aria-hidden="true"
      ></ha-icon><span class="row-copy"><span class="row-title">${title}</span>${detail
        ? html`<span class="separator">\u00a0· </span><span class="detail-text">${detail}</span>`
        : nothing}</span>`;
  }

  private _chevron() {
    return html`<ha-icon class="row-chevron" icon="mdi:chevron-right" aria-hidden="true"></ha-icon>`;
  }

  private _mostUrgent(alerts: StatusAlert[]): StatusAlert {
    const rank = { critical: 0, warning: 1, info: 2 } as const;
    return [...alerts].sort((left, right) => {
      const severity = rank[left.severity] - rank[right.severity];
      if (severity !== 0) return severity;
      const value = (alert: StatusAlert) => maintenanceValue(
        alert.entityId ? this.hass?.states[alert.entityId] : undefined,
        this._config?.maintenance,
      );
      const leftValue = value(left);
      const rightValue = value(right);
      return leftValue !== undefined && rightValue !== undefined ? leftValue - rightValue : 0;
    })[0]!;
  }

  private _maintenanceSummary(alerts: StatusAlert[]): { title: string; detail: string | undefined } {
    const urgent = this._mostUrgent(alerts);
    const entity = urgent.entityId ? this.hass?.states[urgent.entityId] : undefined;
    const value = entity ? keepUnits(this._remaining(entity)) : urgent.rawState;
    if (alerts.length === 1) {
      return {
        title: localize(
          this.hass,
          Number(urgent.rawState) <= 0
            ? "maintenance.is_overdue"
            : urgent.severity === "critical" ? "maintenance.due" : "maintenance.due_soon",
          { name: urgent.label },
        ),
        detail: Number(urgent.rawState) <= 0 ? undefined : value,
      };
    }
    return {
      title: localize(this.hass, "maintenance.alert_summary", { count: alerts.length }),
      detail: value &&
        localize(this.hass, "maintenance.most_urgent", { name: urgent.label, value }),
    };
  }

  /** "16 hours left" or "overdue" for a maintenance counter. */
  private _remaining(entity: HassEntity): string {
    const maintenance = this._config?.maintenance;
    const value = maintenanceValue(entity, maintenance);
    if (value === undefined) return entityState(this.hass!, entity);
    if (value <= 0) return localize(this.hass, "maintenance.overdue");
    return localize(this.hass, "dock.remaining", {
      value: usesOperatingHours(entity, maintenance)
        ? formatOperatingHours(this.hass!, value)
        : formatRemaining(this.hass!, entity) ?? entityState(this.hass!, entity),
    });
  }

  private _maintenanceItems(): MaintenanceItemConfig[] {
    if (!this._config) return [];
    const { display, items } = this._config.maintenance;
    if (
      display === "hidden" ||
      !this._config.sections.order.includes("maintenance") ||
      !this._visibleSections(this._config.view).has("maintenance")
    ) return [];
    return this._config.view === "dock"
      ? items.filter((item) => item.kind?.startsWith("dock"))
      : items;
  }

  private _shownByMaintenance(alert: StatusAlert): boolean {
    return alert.key.startsWith("maintenance:") &&
      this._maintenanceItems().some((item) => item.entity === alert.entityId);
  }

  /** The notice that the collapsible dock row carries in its title. */
  private _dockRowAlert(model: VacuumViewModel): StatusAlert | undefined {
    if (
      !this._config ||
      !this._config.alerts.enabled ||
      this._config.view === "dock" ||
      !this._config.dock.show_warnings_in_header ||
      this._config.dock.display === "hidden" ||
      !this._config.sections.order.includes("dock") ||
      !this._visibleSections(this._config.view).has("dock") ||
      this._dockEntityIds().length === 0
    ) return undefined;
    return this._directDockAlert(model);
  }

  private _visibleAlerts(model: VacuumViewModel): VacuumViewModel["alerts"] {
    if (!this._config?.alerts.enabled) return [];
    return this._config.view === "dock" ? this._dockAlerts(model) : model.alerts;
  }

  private _alertLabel(key: string, fallback: string): string {
    const translated = localize(this.hass, `alert.${key}`);
    return translated === `alert.${key}` ? fallback : translated;
  }

  /** The reason reported by a robot or dock error entity, if it has one. */
  private _alertDetail(alert: StatusAlert): string | undefined {
    if (!this.hass || !alert.entityId) return undefined;
    if (alert.key !== "vacuum_error" && alert.key !== "dock_error") return undefined;
    const entity = this.hass.states[alert.entityId];
    const raw = normalizeRawState(entity?.state);
    if (raw === undefined || GENERIC_ERROR_STATES.has(raw)) return undefined;
    return entityState(this.hass, entity);
  }

  private _alertSummary(alert: StatusAlert): string {
    if (alert.key.startsWith("maintenance:")) {
      const { title, detail } = this._maintenanceSummary([alert]);
      return [title, detail].filter(Boolean).join(" · ");
    }
    const label = this._alertLabel(alert.key, alert.label);
    const detail = this._alertDetail(alert);
    return detail === undefined ? label : `${label}: ${detail}`;
  }

  private _dockEntityIds(): string[] {
    if (!this._config) return [];
    return Object.values(this._config.dock.entities).flatMap((value) => {
      if (typeof value === "string") return [value];
      return value?.entity ? [value.entity] : [];
    });
  }

  private _dockAlerts(model: VacuumViewModel): VacuumViewModel["alerts"] {
    if (!this._config) return [];
    const dockEntityIds = new Set(this._dockEntityIds());
    const dockMaintenanceIds = new Set(
      this._config.maintenance.items
        .filter((item) => item.kind?.startsWith("dock"))
        .map((item) => item.entity),
    );
    const severityOrder = { critical: 0, warning: 1, info: 2 } as const;
    return model.alerts
      .filter((alert) =>
        alert.key.startsWith("dock_") ||
        Boolean(
          alert.entityId &&
          (dockEntityIds.has(alert.entityId) || dockMaintenanceIds.has(alert.entityId)),
        ),
      )
      .sort((left, right) => severityOrder[left.severity] - severityOrder[right.severity]);
  }

  /** Dock problems without due maintenance, which always has its own row. */
  private _directDockAlert(model: VacuumViewModel): StatusAlert | undefined {
    if (!this._config?.alerts.enabled) return undefined;
    return this._dockAlerts(model).find((alert) => !alert.key.startsWith("maintenance:"));
  }

  private _dryingRemaining(): string | undefined {
    const id = this._config?.dock.entities.drying_remaining;
    const entity = id ? this.hass?.states[id] : undefined;
    if (!this.hass || !entity || !hasKnownEntityState(entity)) return undefined;
    const value = formatRemaining(this.hass, entity) ?? entityState(this.hass, entity);
    const text = Number.isFinite(Number(entity.state))
      ? localize(this.hass, "dock.remaining", { value })
      : value;
    return keepUnits(text);
  }

  private _renderDock(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const dock = this._config.dock;
    const dockView = this._config.view === "dock";
    if (this._dockEntityIds().length === 0 || (dock.display === "hidden" && !dockView)) return nothing;

    if (dockView) {
      // The header and the tanks of this card already show the current state.
      const rows = this._dockRows(model, true);
      return rows.length === 0 ? nothing : html`
        <section data-section="dock" aria-label=${localize(this.hass, "section.dock")}>${rows}</section>
      `;
    }

    const activeDock = model.dockActivities.some(
      (activity) => !["idle", "error", "maintenance_required"].includes(activity),
    );
    const hasDockWarning = this._config.alerts.enabled && this._dockAlerts(model).length > 0;
    const open =
      dock.display === "expanded" ||
      (dock.auto_expand_on_activity && activeDock) ||
      (dock.auto_expand_on_warning && hasDockWarning);
    const status = this._dockStatus(model, {
      showWarnings: dock.show_warnings_in_header,
      showActivity: dock.show_activity_in_header,
    });
    const tanks = this._renderDockTanks();
    const rows = this._dockRows(model, status.tone === "active");
    const strip = html`
      <span class="dock-mark" data-tone=${status.tone} aria-hidden="true">
        <ha-icon
          class="row-icon"
          icon=${status.icon}
          data-active=${String(status.tone === "active" && this._animationsEnabled())}
        ></ha-icon>
      </span>
      <span class="row-copy">
        <span class="row-title">${localize(this.hass, "section.dock")}</span>
        <span class="detail-text">${status.text}</span>
      </span>`;

    return html`
      <section class="dock-panel" data-section="dock" aria-label=${localize(this.hass, "section.dock")}>
        ${tanks === nothing && rows.length === 0
          // Nothing to expand, e.g. because the entities do not exist.
          ? html`<div class="row dock-strip">${strip}</div>`
          : html`<details ?open=${open}>
              <summary class="row dock-strip">${strip}${this._chevron()}</summary>
              <div class="dock-content">${tanks}${rows}</div>
            </details>`}
      </section>
    `;
  }

  private _renderDockTanks() {
    const tiles = this._dockTiles();
    if (tiles.length === 0) return nothing;
    return html`<div class="dock-tanks" data-section="dock-tanks"><div class="dock-tank-grid" data-count=${tiles.length}>
      ${tiles.map((tile) => html`<button
        class="dock-tank"
        data-tone=${tile.tone}
        aria-label=${`${tile.label}: ${tile.value}. ${localize(this.hass, "action.more_info")}`}
        @click=${() => fireMoreInfo(this, tile.entityId)}
      >
        <span class="dock-mark" data-tone=${tile.tone}>
          <ha-icon class="row-icon" icon=${tile.icon} aria-hidden="true"></ha-icon>
        </span>
        <span class="dock-tank-copy">
          <span class="dock-tank-label">${tile.label}</span>
          <span class="dock-tank-value">${tile.value}</span>
        </span>
      </button>`)}
    </div></div>`;
  }

  /** Everything of the dock that is not a tank: activity and settings. */
  private _dockRows(model: VacuumViewModel, dryingShown: boolean): TemplateResult[] {
    if (!this.hass || !this._config) return [];
    const entities = this._config.dock.entities;
    const drying = model.dockActivities.includes("mop_drying");
    return [
      this._renderDockError(entities.error, model),
      drying && dryingShown ? nothing : this._renderDockDrying(entities.mop_drying, model),
      entities.emptying_mode
        ? this._renderSelectSetting(
            entities.emptying_mode,
            localize(this.hass, "setting.emptying_mode"),
            false,
            "mdi:trash-can-outline",
          )
        : nothing,
      entities.child_lock ? this._renderChildLock(entities.child_lock) : nothing,
    ].filter((row) => row !== nothing) as TemplateResult[];
  }

  /** "No error" is what "Dock ready" says, so only a remarkable state is listed. */
  private _renderDockError(entityId: string | undefined, model: VacuumViewModel) {
    const entity = entityId ? this.hass?.states[entityId] : undefined;
    if (!this.hass || !entity) return nothing;
    const error = model.alerts.some((alert) => alert.key === "dock_error");
    if (error ? this._config?.alerts.enabled : hasKnownEntityState(entity)) return nothing;
    return this._entityRow(
      localize(this.hass, "dock.error"),
      entityState(this.hass, entity),
      entity.entity_id,
      nothing,
      { icon: "mdi:alert-circle-outline", tone: error ? "critical" : "neutral" },
    );
  }

  private _renderDockDrying(entityId: string | undefined, model: VacuumViewModel) {
    const entity = entityId ? this.hass?.states[entityId] : undefined;
    if (!this.hass || !entity) return nothing;
    const state = booleanState(entity);
    const value = state === undefined
      ? entityState(this.hass, entity)
      : localize(this.hass, state ? "dock.on" : "dock.off");
    const remaining = model.dockActivities.includes("mop_drying")
      ? this._dryingRemaining()
      : undefined;
    return this._entityRow(
      localize(this.hass, "dock.mop_drying"),
      [value, remaining].filter(Boolean).join(" · "),
      entity.entity_id,
      nothing,
      { icon: "mdi:fan", tone: state ? "active" : "neutral" },
    );
  }

  private _dockTiles(): DockTile[] {
    if (!this.hass || !this._config) return [];
    return DOCK_TANKS.flatMap(({ key, icon }) => {
      const config = binaryConfig(this._config!.dock.entities[key]);
      const entity = config && this.hass!.states[config.entity];
      if (!config || !entity) return [];
      return [{
        entityId: config.entity,
        icon,
        label: config.name ?? localize(this.hass, `dock.${key}`),
        ...this._binaryStatus(config, entity),
      }];
    });
  }

  private _binaryStatus(
    config: BinaryEntityConfig,
    entity: HassEntity,
  ): { value: string; tone: Tone } {
    const on = booleanState(entity);
    const own = entityState(this.hass!, entity);
    if (on === undefined) return { value: own, tone: "neutral" };
    const text = (key: string) => localize(this.hass, key);
    switch (config.on_is) {
      case "ok":
        return on ? { value: text("binary.ok"), tone: "ok" } : { value: text("binary.check"), tone: "warning" };
      case "warning":
        return on ? { value: text("binary.check"), tone: "warning" } : { value: text("binary.ok"), tone: "ok" };
      case "active":
        return on ? { value: text("dock.on"), tone: "active" } : { value: text("dock.off"), tone: "neutral" };
      case "installed":
        return on ? { value: text("binary.installed"), tone: "ok" } : { value: text("binary.missing"), tone: "warning" };
      case "missing":
        return on ? { value: text("binary.missing"), tone: "warning" } : { value: text("binary.installed"), tone: "ok" };
      default:
        // Without a configured meaning only Home Assistant's own one is used.
        return {
          value: own,
          tone: entity.attributes.device_class === "problem" ? (on ? "warning" : "ok") : "neutral",
        };
    }
  }

  private _renderChildLock(entityId: string) {
    if (!this.hass) return nothing;
    const entity = this.hass.states[entityId];
    if (!entity) return nothing;
    const on = booleanState(entity) === true;
    const label = localize(this.hass, "setting.child_lock");
    return html`<div class="setting-row">
      <span class="row-label">${this._rowIcon("mdi:lock-outline")}<span>${label}</span></span>
      ${this._renderSwitch(on, entity, () => this._requestSwitch(entityId, !on, on), label)}
    </div>`;
  }

  /** A toggle with its state as text, so it never depends on color alone. */
  private _renderSwitch(on: boolean, entity: HassEntity, toggle: () => void, label: string) {
    return html`<button
      class="switch"
      role="switch"
      aria-checked=${String(on)}
      aria-label=${label}
      ?disabled=${this._writeBusy() || ["unknown", "unavailable"].includes(entity.state.toLowerCase())}
      @click=${toggle}
    ><span>${this.hass ? switchStateText(this.hass, entity, on) : ""}</span><span class="switch-track" aria-hidden="true"></span></button>`;
  }

  private _requestSwitch(entityId: string, turnOn: boolean, requireConfirmation: boolean): void {
    if (!this.hass || this._writeBusy()) return;
    const service = turnOn ? "turn_on" : "turn_off";
    if (requireConfirmation) {
      this._openSwitchConfirmation(
        entityId,
        turnOn,
        entityName(this.hass, this.hass.states[entityId]) || entityId,
      );
      return;
    }
    void this._executeService("switch", service, entityId);
  }

  private _openSwitchConfirmation(entityId: string, turnOn: boolean, name: string): void {
    this._openConfirmation({
      kind: "service",
      title: localize(this.hass, "confirm.switch_title"),
      text: `${name}: ${localize(this.hass, turnOn ? "dock.on" : "dock.off")}`,
      confirmText: localize(this.hass, turnOn ? "action.switch_on" : "action.switch_off"),
      domain: "switch",
      service: turnOn ? "turn_on" : "turn_off",
      entityId,
    });
  }

  private _renderDetails(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const e = this._config.entities;
    const hasContent = [
      e.last_start,
      e.last_end,
      e.vacuum_mode,
      e.mop_mode,
      e.mop_intensity,
      e.volume,
    ].some(Boolean);
    if (!hasContent) return nothing;
    const lockSettings = ACTIVE_ROBOT_STATES.includes(model.activity);

    return html`
      <section data-section="details">
        <details ?open=${this._config.density === "detailed"}>
          <summary class="row">
            ${this._rowContent("mdi:tune-variant", localize(this.hass, "section.details"))}${this._chevron()}
          </summary>
          <div class="details-content">
            ${e.last_start ? this._configuredEntityRow(e.last_start, localize(this.hass, "metric.last_start")) : nothing}
            ${e.last_end ? this._configuredEntityRow(e.last_end, localize(this.hass, "metric.last_end")) : nothing}
            ${e.vacuum_mode
              ? this._renderSelectSetting(e.vacuum_mode, localize(this.hass, "setting.vacuum_mode"), lockSettings)
              : nothing}
            ${e.mop_mode
              ? this._renderSelectSetting(e.mop_mode, localize(this.hass, "setting.mop_mode"), lockSettings)
              : nothing}
            ${e.mop_intensity
              ? this._renderSelectSetting(e.mop_intensity, localize(this.hass, "setting.mop_intensity"), lockSettings)
              : nothing}
            ${e.volume ? this._renderVolume(e.volume, lockSettings) : nothing}
          </div>
        </details>
      </section>
    `;
  }

  private _configuredEntityRow(entityId: string, label: string) {
    if (!this.hass) return nothing;
    const entity = this.hass.states[entityId];
    if (!entity) return nothing;
    return this._entityRow(label, entityState(this.hass, entity), entityId);
  }

  private _entityRow(
    label: string,
    value: string,
    entityId: string,
    extra: TemplateResult | typeof nothing = nothing,
    { icon, tone = "neutral" }: { icon?: string; tone?: Tone } = {},
  ) {
    return html`<button
      class="entity-row"
      title=${localize(this.hass, "action.more_info")}
      @click=${() => fireMoreInfo(this, entityId)}
    >
      <span class="row-label">${icon ? this._rowIcon(icon, tone) : nothing}<span>${label}</span></span>
      <span class="entity-value" data-tone=${tone}>${value}${extra}</span>
    </button>`;
  }

  private _rowIcon(icon: string, tone: Tone = "neutral") {
    return html`<ha-icon class="row-icon" icon=${icon} data-tone=${tone} aria-hidden="true"></ha-icon>`;
  }

  private _renderSelectSetting(entityId: string, label: string, disabled: boolean, icon?: string) {
    if (!this.hass) return nothing;
    const entity = this.hass.states[entityId];
    if (!entity) return nothing;
    const options = Array.isArray(entity.attributes.options) ? entity.attributes.options : [];
    const knownOption = options.includes(entity.state);
    return html`<label class="setting-row">
      <span class="row-label">${icon ? this._rowIcon(icon) : nothing}<span>${label}</span></span>
      <span class="select"><select
        ?disabled=${disabled || this._writeBusy() || ["unknown", "unavailable"].includes(entity.state)}
        @change=${(event: Event) => {
          const control = event.currentTarget as HTMLSelectElement;
          void this._setSelectOption(entityId, control.value, control);
        }}
      >
        ${knownOption
          ? nothing
          : html`<option .value=${entity.state} .selected=${live(true)} disabled>
              ${entityState(this.hass, entity)}
            </option>`}
        ${options.map((option) => html`<option
          .value=${option}
          .selected=${live(option === entity.state)}
        >${entityState(this.hass!, entity, option)}</option>`)}
      </select><ha-icon icon="mdi:chevron-right" aria-hidden="true"></ha-icon></span>
    </label>`;
  }

  private async _setSelectOption(
    entityId: string,
    option: string,
    control?: HTMLSelectElement,
  ): Promise<void> {
    const currentState = this.hass?.states[entityId]?.state;
    if (!this.hass || this._writeBusy()) {
      if (control && currentState !== undefined) control.value = currentState;
      return;
    }
    const hass = this.hass;
    const token = ++this._serviceRequestToken;
    this._commandBusy = true;
    try {
      await hass.callService("select", "select_option", { option }, { entity_id: entityId });
    } catch {
      if (token !== this._serviceRequestToken) return;
      const actualState = hass.states[entityId]?.state;
      if (control && actualState !== undefined) control.value = actualState;
      this._showNotice("error", localize(hass, "command.failed"));
    } finally {
      if (token === this._serviceRequestToken) this._commandBusy = false;
    }
  }

  private _renderVolume(entityId: string, disabled: boolean) {
    if (!this.hass) return nothing;
    const entity = this.hass.states[entityId];
    if (!entity) return nothing;
    const value = Number(entity.state);
    const min = Number(entity.attributes.min ?? 0);
    const max = Number(entity.attributes.max ?? 100);
    const step = Number(entity.attributes.step ?? 1);
    if (![value, min, max, step].every(Number.isFinite)) return nothing;
    const position = (current: number) =>
      `${max > min ? Math.min(100, Math.max(0, ((current - min) / (max - min)) * 100)) : 0}%`;
    return html`<label class="setting-row">
      <span>${localize(this.hass, "setting.volume")} · ${value}</span>
      <input
        type="range"
        .value=${live(String(value))}
        style=${live(`--value:${position(value)}`)}
        min=${String(min)}
        max=${String(max)}
        step=${String(step)}
        ?disabled=${disabled || this._writeBusy()}
        @input=${(event: Event) => {
          // Only moves the filled track; the value is sent on release.
          const control = event.currentTarget as HTMLInputElement;
          control.style.setProperty("--value", position(Number(control.value)));
        }}
        @change=${(event: Event) => {
          const control = event.currentTarget as HTMLInputElement;
          void this._setNumberValue(entityId, Number(control.value), control);
        }}
      />
    </label>`;
  }

  private async _setNumberValue(
    entityId: string,
    value: number,
    control?: HTMLInputElement,
  ): Promise<void> {
    const currentValue = Number(this.hass?.states[entityId]?.state);
    if (!this.hass || this._writeBusy() || !Number.isFinite(value)) {
      if (control && Number.isFinite(currentValue)) resetRange(control, currentValue);
      return;
    }
    const hass = this.hass;
    const token = ++this._serviceRequestToken;
    this._commandBusy = true;
    try {
      await hass.callService("number", "set_value", { value }, { entity_id: entityId });
    } catch {
      if (token !== this._serviceRequestToken) return;
      const actualValue = Number(hass.states[entityId]?.state);
      if (control && Number.isFinite(actualValue)) resetRange(control, actualValue);
      this._showNotice("error", localize(hass, "command.failed"));
    } finally {
      if (token === this._serviceRequestToken) this._commandBusy = false;
    }
  }

  private _renderMaintenance(model: VacuumViewModel) {
    if (!this.hass || !this._config) return nothing;
    const items = this._maintenanceItems();
    if (items.length === 0) return nothing;
    const alerts = this._visibleAlerts(model).filter((alert) => this._shownByMaintenance(alert));
    const summary = alerts.length > 0 ? this._maintenanceSummary(alerts) : undefined;
    return html`
      <section data-section="maintenance">
        <details ?open=${this._config.maintenance.display === "expanded"}>
          <summary class="row">
            ${this._rowContent(
              "mdi:wrench-clock",
              summary?.title ?? localize(this.hass, "section.maintenance"),
              summary ? summary.detail : this._nextMaintenance(items),
              alerts.length > 0 ? this._mostUrgent(alerts).severity : "neutral",
            )}${this._chevron()}
          </summary>
          <div class="details-content">
            ${items.map((item) => this._renderMaintenanceItem(item))}
          </div>
        </details>
      </section>
    `;
  }

  /** The next item to come up, as long as nothing is due. */
  private _nextMaintenance(items: MaintenanceItemConfig[]): string | undefined {
    const counters = items.flatMap((item) => {
      const entity = this.hass?.states[item.entity];
      const value = maintenanceValue(entity, this._config?.maintenance);
      return entity && value !== undefined ? [{ item, entity, value }] : [];
    });
    const units = new Set(counters.map(({ entity }) =>
      usesOperatingHours(entity, this._config?.maintenance)
        ? "h"
        : entity.attributes.unit_of_measurement));
    // Hours cannot be compared with percent.
    if (counters.length === 0 || units.size > 1) return undefined;
    const next = counters.reduce((first, other) => (other.value < first.value ? other : first));
    return localize(this.hass, "maintenance.next", {
      name: next.item.name ?? entityName(this.hass!, next.entity),
      value: keepUnits(this._remaining(next.entity)),
    });
  }

  private _renderMaintenanceItem(item: MaintenanceItemConfig) {
    if (!this.hass || !this._config) return nothing;
    const entity = this.hass.states[item.entity];
    if (!entity) return nothing;
    const value = maintenanceValue(entity, this._config.maintenance);
    const { warning, critical } = maintenanceLimits(item, this._config.maintenance);
    const tone: Tone = value === undefined || value > warning
      ? "neutral"
      : value <= critical ? "critical" : "warning";
    const color = `var(--vc-${tone === "critical" ? "error" : tone === "warning" ? "warning" : "success"})`;
    const percentage = value !== undefined && entity.attributes.unit_of_measurement === "%"
      ? Math.min(100, Math.max(0, value))
      : undefined;
    return this._entityRow(
      item.name ?? entityName(this.hass, entity),
      this._remaining(entity),
      item.entity,
      percentage !== undefined
        ? html`<span class="maintenance-bar" aria-hidden="true"><span style=${`--remaining:${percentage}%;--bar-color:${color}`}></span></span>`
        : nothing,
      { tone },
    );
  }

  private _mapPicture(): string | undefined {
    const id = this._config?.entities.map;
    const entity = id ? this.hass?.states[id] : undefined;
    const picture = this.hass && entity ? resolveEntityPicture(this.hass, entity) : undefined;
    return picture === this._failedPicture ? undefined : picture;
  }

  /** While the robot is out, an enabled map moves to the top of the card. */
  private _liveMapPicture(model: VacuumViewModel): string | undefined {
    if (
      !this._config ||
      this._config.density === "compact" ||
      !ACTIVE_ROBOT_STATES.includes(model.activity)
    ) return undefined;
    const visible = this._visibleSections(this._config.view);
    return ["activity", "map"].every(
      (section) => visible.has(section) && this._config!.sections.order.includes(section),
    ) ? this._mapPicture() : undefined;
  }

  private _mapImage(picture: string, alt: string) {
    return html`<img
      class="map-image"
      src=${picture}
      loading="lazy"
      decoding="async"
      alt=${alt}
      @error=${() => { this._failedPicture = picture; }}
    />`;
  }

  private _renderMap(model: VacuumViewModel) {
    if (!this.hass || !this._config?.entities.map || this._liveMapPicture(model)) return nothing;
    const entity = this.hass.states[this._config.entities.map];
    const picture = this._mapPicture();
    if (!entity || !picture) return nothing;
    return html`
      <section data-section="map">
        <details ?open=${this._mapOpen} @toggle=${this._handleMapToggle}>
          <summary class="row">
            ${this._rowContent("mdi:map-outline", localize(this.hass, "section.map"))}${this._chevron()}
          </summary>
          ${this._mapOpen
            ? html`<div class="map-content">${this._mapImage(picture, entityName(this.hass, entity))}</div>`
            : nothing}
        </details>
      </section>
    `;
  }

  private _handleMapToggle(event: Event): void {
    this._mapOpen = (event.currentTarget as HTMLDetailsElement).open;
  }

  private _renderDiagnostics() {
    if (!this.hass || !this._config) return nothing;
    const diagnostics = this._config.diagnostics;
    if (diagnostics.display === "hidden" || diagnostics.items.length === 0) return nothing;
    return html`
      <section data-section="diagnostics">
        <details ?open=${diagnostics.display === "expanded"}>
          <summary class="row">
            ${this._rowContent("mdi:stethoscope", localize(this.hass, "section.diagnostics"))}${this._chevron()}
          </summary>
          <div class="details-content">
            ${diagnostics.items.map((item) => {
              const entity = this.hass?.states[item.entity];
              if (!entity || !this.hass) return nothing;
              const isSwitch = item.entity.startsWith("switch.");
              const name = item.name ?? entityName(this.hass, entity);
              const turnOn = booleanState(entity) !== true;
              const copy = html`<span class="diagnostic-copy">
                <span>${name}</span>
                <span class="detail-text">${item.entity}</span>
                <span class="detail-text">
                  ${localize(this.hass, "diagnostic.raw_state")}: ${entity.state}
                  · ${localize(this.hass, "diagnostic.last_changed")}:
                  <time datetime=${entity.last_changed}>${formatTimestamp(this.hass, entity.last_changed) ?? entity.last_changed}</time>
                </span>
              </span>`;
              return isSwitch
                ? html`<div class="entity-row">
                    ${copy}
                    ${this._renderSwitch(
                      !turnOn,
                      entity,
                      () => this._requestDiagnosticSwitch(item.entity, turnOn, item.confirmation === "always", name),
                      name,
                    )}
                  </div>`
                : html`<button
                    class="entity-row"
                    title=${localize(this.hass, "action.more_info")}
                    @click=${() => fireMoreInfo(this, item.entity)}
                  >${copy}<span class="entity-value">${entityState(this.hass, entity)}</span></button>`;
            })}
          </div>
        </details>
      </section>
    `;
  }

  private _requestDiagnosticSwitch(
    entityId: string,
    turnOn: boolean,
    alwaysConfirm: boolean,
    name: string,
  ): void {
    if (!this.hass || this._writeBusy()) return;
    if (alwaysConfirm || !turnOn) {
      this._openSwitchConfirmation(entityId, turnOn, name);
    } else {
      void this._executeService("switch", "turn_on", entityId);
    }
  }

  private _openConfirmation(
    confirmation: ConfirmationState,
    returnFocus?: HTMLElement,
  ): void {
    const activeElement = this.shadowRoot?.activeElement;
    this._dialogReturnFocus =
      returnFocus ??
      this._dialogReturnFocus ??
      (activeElement instanceof HTMLElement ? activeElement : undefined);

    this._clearConfirmationArmTimer();
    const sequence = ++this._confirmationSequence;
    this._confirmationArmed = false;
    this._confirmation = confirmation;
    this._confirmationArmTimer = window.setTimeout(() => {
      if (sequence !== this._confirmationSequence || !this._confirmation) return;
      this._confirmationArmTimer = undefined;
      this._confirmationArmed = true;
    }, CONFIRMATION_ARM_DELAY_MS);
  }

  private _clearConfirmationArmTimer(): void {
    if (this._confirmationArmTimer !== undefined) {
      window.clearTimeout(this._confirmationArmTimer);
      this._confirmationArmTimer = undefined;
    }
  }

  private _setBackgroundInert(inert: boolean): void {
    for (const element of this.renderRoot.querySelectorAll<HTMLElement>(
      ".shell > :not(.dialog-backdrop)",
    )) {
      element.toggleAttribute("inert", inert);
    }
  }

  private _renderConfirmation() {
    if (!this.hass || !this._confirmation) return nothing;
    const confirmation = this._confirmation;
    const isProgram = confirmation.kind === "program";
    const name = isProgram ? this._programName(confirmation.program, confirmation.index) : "";
    const robot = this._config
      ? entityName(this.hass, this.hass.states[this._config.entity]) || this._config.name || this._config.entity
      : "";
    const title = isProgram
      ? confirmation.program.confirmation?.title ?? localize(this.hass, "program.confirm_title")
      : confirmation.title;
    const text = isProgram
      ? confirmation.program.confirmation?.text ?? localize(this.hass, "program.confirm_text", { name, robot })
      : confirmation.text;
    const hasBlock = isProgram && confirmation.issues.some((issue) => issue.severity === "block");
    const confirmText = isProgram
      ? confirmation.program.confirmation?.confirm_text ?? localize(this.hass, "action.confirm")
      : confirmation.confirmText;
    const dismissText = isProgram
      ? confirmation.program.confirmation?.dismiss_text ?? localize(this.hass, "action.cancel")
      : localize(this.hass, "action.cancel");

    return html`<div
      class="dialog-backdrop"
      @click=${this._onBackdropClick}
      @keydown=${this._onDialogKeydown}
    >
      <div
        class="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="vc-dialog-title"
        aria-describedby="vc-dialog-text"
        tabindex="-1"
      >
        <h3 id="vc-dialog-title">${title}</h3>
        <p id="vc-dialog-text">${text}</p>
        ${isProgram && confirmation.issues.length > 0
          ? html`<ul class="dialog-issues">
              ${confirmation.issues.map(
                (issue) => html`<li data-severity=${issue.severity}>
                  <ha-icon
                    icon=${issue.severity === "block" ? "mdi:alert-circle" : "mdi:alert"}
                    aria-hidden="true"
                  ></ha-icon>
                  <span>${issue.label}</span>
                </li>`,
              )}
            </ul>`
          : nothing}
        <div class="dialog-actions">
          <button data-dialog-cancel @click=${this._closeConfirmation}>${dismissText}</button>
          <button
            class=${isProgram ? "primary" : confirmation.service === "stop" ? "danger" : "primary"}
            data-dialog-primary
            ?disabled=${
              !this._confirmationArmed ||
              hasBlock ||
              this._commandBusy ||
              this._programBusy()
            }
            @click=${this._confirmCurrent}
          >${confirmText}</button>
        </div>
      </div>
    </div>`;
  }

  private _closeConfirmation = (): void => {
    const returnFocus = this._dialogReturnFocus;
    this._clearConfirmationArmTimer();
    this._confirmationSequence += 1;
    this._confirmationArmed = false;
    this._confirmation = undefined;
    this._dialogReturnFocus = undefined;
    void this.updateComplete.then(() => {
      if (!this.isConnected) return;
      if (
        returnFocus?.isConnected &&
        !(returnFocus instanceof HTMLButtonElement && returnFocus.disabled)
      ) {
        returnFocus.focus();
        return;
      }
      const fallback =
        this.renderRoot.querySelector<HTMLElement>(".notice[tabindex]") ??
        this.renderRoot.querySelector<HTMLElement>(".header h2");
      fallback?.focus();
    });
  };

  private _onBackdropClick = (event: MouseEvent): void => {
    if (event.target === event.currentTarget) this._closeConfirmation();
  };

  private _onDialogKeydown = (event: KeyboardEvent): void => {
    if (event.key === "Escape") {
      event.preventDefault();
      this._closeConfirmation();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = Array.from(
      this.renderRoot.querySelectorAll<HTMLButtonElement>(".dialog button:not(:disabled)"),
    );
    if (focusable.length === 0) {
      event.preventDefault();
      this.renderRoot.querySelector<HTMLElement>(".dialog")?.focus();
      return;
    }
    if (focusable.length === 1) {
      event.preventDefault();
      focusable[0]?.focus();
      return;
    }
    const current = focusable.indexOf(this.shadowRoot?.activeElement as HTMLButtonElement);
    const next = event.shiftKey
      ? current <= 0
        ? focusable.length - 1
        : current - 1
      : current >= focusable.length - 1
        ? 0
        : current + 1;
    event.preventDefault();
    focusable[next]?.focus();
  };

  private _confirmCurrent = (): void => {
    const confirmation = this._confirmation;
    if (!confirmation || !this._confirmationArmed) return;
    // Close the synchronous re-entry window before starting any command. A
    // second click dispatched from the same pointer/key sequence is ignored
    // even before Lit has updated the disabled attribute.
    this._confirmationArmed = false;
    this._clearConfirmationArmTimer();
    if (confirmation.kind === "program") {
      void this._performProgram(confirmation);
      return;
    }
    this._closeConfirmation();
    void this._executeService(
      confirmation.domain,
      confirmation.service,
      confirmation.entityId,
    );
  };
}

declare global {
  interface HTMLElementTagNameMap {
    "vacuum-control-card": VacuumCard;
  }
}
