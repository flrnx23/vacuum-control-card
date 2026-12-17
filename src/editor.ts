import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from "lit";

import { entityState, formatOperatingHours, formatRemaining } from "./ha";
import { maintenanceLimits, maintenanceValue, usesOperatingHours } from "./state";
import type {
  AlertSeverity,
  AlertSource,
  Appearance,
  BinaryEntityConfig,
  BinaryOnMeaning,
  Density,
  DisplayMode,
  DockEntitiesConfig,
  HomeAssistant,
  MaintenanceItemConfig,
  MaintenanceTimeUnit,
  OverviewItem,
  ProgramConfig,
  SemanticEntitiesConfig,
  TaskKind,
  VacuumCardConfig,
  VacuumView,
} from "./types";

type Language = "de" | "en";
type SemanticEntityKey = keyof SemanticEntitiesConfig;

interface EntityFieldDefinition {
  key: SemanticEntityKey;
  domains: string[];
}

const VIEWS: VacuumView[] = ["combined", "robot", "dock"];
const DENSITIES: Density[] = ["auto", "compact", "comfortable", "detailed"];
const APPEARANCES: Appearance[] = ["adaptive", "accent"];
const ALERT_SEVERITIES: AlertSeverity[] = ["info", "warning", "critical"];
const DEFAULT_ALERT_SEVERITIES: Record<AlertSource, AlertSeverity> = {
  robot_unavailable: "critical",
  robot_offline: "critical",
  vacuum_error: "critical",
  dock_error: "critical",
  water_shortage: "warning",
  dock_clean_water_tank: "warning",
  dock_dirty_water_tank: "warning",
  dock_cleaning_solution: "warning",
  maintenance_warning: "warning",
  maintenance_critical: "critical",
};
const ALERT_SOURCES: AlertSource[] = [
  "robot_unavailable",
  "robot_offline",
  "vacuum_error",
  "dock_error",
  "water_shortage",
  "dock_clean_water_tank",
  "dock_dirty_water_tank",
  "dock_cleaning_solution",
  "maintenance_warning",
  "maintenance_critical",
];
const DISPLAY_MODES: DisplayMode[] = ["expanded", "collapsed", "hidden"];
const BINARY_ON_MEANINGS: BinaryOnMeaning[] = [
  "unknown",
  "ok",
  "warning",
  "active",
  "installed",
  "missing",
];
const PROGRAM_KINDS: TaskKind[] = ["vacuum", "mop", "combo", "unknown"];
const OVERVIEW_ITEMS: readonly OverviewItem[] = ["battery", "progress", "area", "duration"];
const SELECTABLE_SECTIONS = [
  "activity",
  "controls",
  "programs",
  "alerts",
  "dock",
  "details",
  "maintenance",
  "map",
  "diagnostics",
] as const;
const COMBINED_SECTION_ORDER = [
  "activity",
  "controls",
  "programs",
  "alerts",
  "dock",
] as const;
const ROBOT_SECTION_ORDER = ["activity", "controls", "programs", "alerts"] as const;
const DOCK_SECTION_ORDER = ["alerts", "dock", "maintenance", "diagnostics"] as const;
const ALL_SECTION_ORDER = [
  "activity",
  "controls",
  "programs",
  "alerts",
  "dock",
  "details",
  "maintenance",
  "map",
  "diagnostics",
] as const;

type SelectableSection = (typeof SELECTABLE_SECTIONS)[number];

type SimpleDockEntityKey =
  | "error"
  | "mop_drying"
  | "drying_remaining"
  | "emptying_mode"
  | "child_lock";
type BinaryDockEntityKey =
  | "clean_water_tank"
  | "dirty_water_tank"
  | "cleaning_solution";

const ENTITY_FIELDS: EntityFieldDefinition[] = [
  { key: "status", domains: ["sensor"] },
  { key: "battery", domains: ["sensor"] },
  { key: "charging", domains: ["binary_sensor"] },
  { key: "cleaning", domains: ["binary_sensor"] },
  { key: "progress", domains: ["sensor"] },
  { key: "area", domains: ["sensor"] },
  { key: "duration", domains: ["sensor"] },
  { key: "last_start", domains: ["sensor"] },
  { key: "last_end", domains: ["sensor"] },
  { key: "map", domains: ["image", "camera"] },
  { key: "vacuum_mode", domains: ["select"] },
  { key: "mop_mode", domains: ["select"] },
  { key: "mop_intensity", domains: ["select"] },
  { key: "volume", domains: ["number"] },
  { key: "mop_attached", domains: ["binary_sensor"] },
  { key: "water_tank_attached", domains: ["binary_sensor"] },
  { key: "water_shortage", domains: ["binary_sensor"] },
  { key: "vacuum_error", domains: ["sensor"] },
];

const TRANSLATIONS = {
  de: {
    basic: "Basis",
    robot: "Saugroboter",
    name: "Name (optional)",
    view: "Ansicht",
    density: "Dichte",
    appearance: "Design",
    entities: "Entitäten",
    entitiesHint: "Optionale Quellen für Status, Fortschritt, Wischen und Karte.",
    selectedSummary: "{count} von {total} ausgewählt",
    programs: "Programme",
    programsHint:
      "Reinigungsprogramme und Routinen werden als Button-Entitäten hinzugefügt. Vor jedem Start fragt die Karte immer nach einer Bestätigung.",
    noPrograms: "Noch keine ausgewählt",
    programsSummary: "{count} ausgewählt",
    chooseButton: "Button-Entität auswählen",
    add: "Hinzufügen",
    remove: "Entfernen",
    program: "Programm",
    programName: "Anzeigename (optional)",
    kind: "Reinigungsart",
    duplicateProgram: "Dieses Programm wurde bereits hinzugefügt.",
    missingRobot: "Bitte eine vacuum-Entität auswählen.",
    unknownValue: "Unbekannter Wert",
    viewCombined: "Roboter und Station",
    viewRobot: "Nur Roboter",
    viewDock: "Nur Station",
    densityAuto: "Automatisch",
    densityCompact: "Kompakt",
    densityComfortable: "Komfortabel",
    densityDetailed: "Detailliert",
    appearanceAdaptive: "An Dashboard/Theme angepasst (empfohlen)",
    appearanceAccent: "Dynamisch und farbig",
    quickInfo: "Schnellinformationen",
    quickInfoHint: "Werte unter dem Status. Name und Status bleiben immer sichtbar.",
    content: "Inhalte",
    visibleSections: "Sichtbare Bereiche",
    noSections: "Nur Name und Status",
    alertsOptional:
      "Hinweise sind optional. Ohne sie meldet die Karte weder Störungen noch fällige Wartung.",
    alertSettings: "Hinweise",
    alertSummary: "{count} Quellen",
    alertSettingsHint:
      "Lege für jede verwendete Quelle fest, wie wichtig ihr Hinweis dargestellt wird.",
    severityInfo: "Information",
    severityWarning: "Warnung",
    severityCritical: "Kritisch",
    alert_robot_unavailable: "Roboter nicht verfügbar",
    alert_robot_offline: "Roboter offline",
    alert_vacuum_error: "Roboterfehler",
    alert_dock_error: "Stationsfehler",
    alert_water_shortage: "Wassermangel",
    alert_dock_clean_water_tank: "Frischwassertank",
    alert_dock_dirty_water_tank: "Schmutzwassertank",
    alert_dock_cleaning_solution: "Reinigungsflüssigkeit",
    alert_maintenance_warning: "Wartung fällig",
    alert_maintenance_critical: "Wartung dringend",
    maintenanceSettings: "Wartung",
    maintenanceSettingsHint:
      "Ein Hinweis erscheint, sobald der Rest die eingestellte Grenze erreicht oder unterschreitet.",
    maintenanceSummary: "{count} Punkte",
    maintenanceDue: "{count} fällig",
    maintenanceHoursHint:
      "Betriebsstunden laufen nur weiter, während das Gerät arbeitet. Im Alltag dauert es also deutlich länger.",
    maintenanceTime: "Zeiten angeben in",
    maintenanceTimeHours: "Betriebsstunden (empfohlen)",
    maintenanceTimeSensor: "Einheit des Sensors",
    maintenanceNoticeOff: "Hinweise auf fällige Wartung sind unter „Inhalte“ ausgeschaltet.",
    remaining: "noch {value}",
    overdue: "überfällig",
    noValue: "kein Messwert",
    warningBelow: "Hinweis unter",
    criticalBelow: "Dringend unter",
    warningSeverity: "Hinweis als",
    criticalSeverity: "Dringend als",
    unit_d: "Tage",
    unit_h: "Stunden",
    unit_min: "Minuten",
    unit_s: "Sekunden",
    sectionActivity: "Aktivität",
    sectionControls: "Steuerung",
    sectionPrograms: "Programme",
    sectionAlerts: "Hinweise",
    sectionDock: "Station",
    sectionDetails: "Robotereinstellungen",
    sectionMaintenance: "Wartungsliste",
    sectionDueMaintenance: "Fällige Wartung",
    sectionMap: "Karte",
    sectionDiagnostics: "Technische Diagnose",
    kindVacuum: "Saugen",
    kindMop: "Wischen",
    kindCombo: "Saugen und Wischen",
    kindUnknown: "Nicht festgelegt",
    status: "Status",
    battery: "Batterie",
    charging: "Ladestatus",
    cleaning: "Reinigt",
    progress: "Reinigungsfortschritt",
    area: "Reinigungsfläche",
    duration: "Reinigungszeit",
    last_start: "Letzter Reinigungsbeginn",
    last_end: "Letztes Reinigungsende",
    map: "Karte",
    vacuum_mode: "Saugmodus",
    mop_mode: "Wischmodus",
    mop_intensity: "Wischintensität",
    volume: "Lautstärke",
    mop_attached: "Mopp angebracht",
    water_tank_attached: "Wassertank angebracht",
    water_shortage: "Wasserknappheit",
    vacuum_error: "Staubsaugerfehler",
    dock: "Station",
    dockHint:
      "Darstellung, Aktivitäten, Füllstände und Einstellungen der Reinigungsstation festlegen.",
    dockDisplay: "Darstellung",
    displayExpanded: "Ausgeklappt",
    displayCollapsed: "Eingeklappt",
    displayHidden: "Ausgeblendet",
    dockError: "Stationsfehler",
    mopDrying: "Mopp-Trocknung",
    dryingRemaining: "Verbleibende Trocknungszeit",
    emptyingMode: "Entleerungsmodus",
    childLock: "Kindersicherung",
    cleanWaterTank: "Frischwassertank",
    dirtyWaterTank: "Schmutzwassertank",
    cleaningSolution: "Reinigungsflüssigkeit",
    onMeaning: "Bedeutung des Zustands „on“",
    onUnknown: "Wie von Home Assistant gemeldet",
    onOk: "In Ordnung",
    onWarning: "Warnung",
    onActive: "Aktiv",
    onInstalled: "Vorhanden / eingesetzt",
    onMissing: "Fehlt",
  },
  en: {
    basic: "Basics",
    robot: "Vacuum robot",
    name: "Name (optional)",
    view: "View",
    density: "Density",
    appearance: "Design",
    entities: "Entities",
    entitiesHint: "Optional sources for status, progress, mopping, and the map.",
    selectedSummary: "{count} of {total} selected",
    programs: "Programs",
    programsHint:
      "Cleaning programs and routines are added as button entities. The card always asks for confirmation before starting one.",
    noPrograms: "None selected yet",
    programsSummary: "{count} selected",
    chooseButton: "Choose button entity",
    add: "Add",
    remove: "Remove",
    program: "Program",
    programName: "Display name (optional)",
    kind: "Cleaning type",
    duplicateProgram: "This program has already been added.",
    missingRobot: "Please select a vacuum entity.",
    unknownValue: "Unknown value",
    viewCombined: "Robot and dock",
    viewRobot: "Robot only",
    viewDock: "Dock only",
    densityAuto: "Automatic",
    densityCompact: "Compact",
    densityComfortable: "Comfortable",
    densityDetailed: "Detailed",
    appearanceAdaptive: "Match dashboard/theme (recommended)",
    appearanceAccent: "Dynamic and colorful",
    quickInfo: "Quick information",
    quickInfoHint: "Values below the status. Name and status always remain visible.",
    content: "Content",
    visibleSections: "Visible sections",
    noSections: "Name and status only",
    alertsOptional:
      "Notices are optional. Without them, the card reports neither problems nor due maintenance.",
    alertSettings: "Notices",
    alertSummary: "{count} sources",
    alertSettingsHint:
      "Choose how prominently each configured notice source should be displayed.",
    severityInfo: "Information",
    severityWarning: "Warning",
    severityCritical: "Critical",
    alert_robot_unavailable: "Robot unavailable",
    alert_robot_offline: "Robot offline",
    alert_vacuum_error: "Robot error",
    alert_dock_error: "Dock error",
    alert_water_shortage: "Water shortage",
    alert_dock_clean_water_tank: "Clean-water tank",
    alert_dock_dirty_water_tank: "Dirty-water tank",
    alert_dock_cleaning_solution: "Cleaning solution",
    alert_maintenance_warning: "Maintenance due",
    alert_maintenance_critical: "Maintenance urgent",
    maintenanceSettings: "Maintenance",
    maintenanceSettingsHint:
      "A notice appears as soon as the remaining amount reaches the limit or falls below it.",
    maintenanceSummary: "{count} items",
    maintenanceDue: "{count} due",
    maintenanceHoursHint:
      "Operating hours only count while the device is working. In everyday life, it takes considerably longer.",
    maintenanceTime: "Show times in",
    maintenanceTimeHours: "Operating hours (recommended)",
    maintenanceTimeSensor: "Unit of the sensor",
    maintenanceNoticeOff: "Notices about due maintenance are turned off under “Content”.",
    remaining: "{value} left",
    overdue: "overdue",
    noValue: "no reading",
    warningBelow: "Notice below",
    criticalBelow: "Urgent below",
    warningSeverity: "Show notice as",
    criticalSeverity: "Show urgent as",
    unit_d: "days",
    unit_h: "hours",
    unit_min: "minutes",
    unit_s: "seconds",
    sectionActivity: "Activity",
    sectionControls: "Controls",
    sectionPrograms: "Programs",
    sectionAlerts: "Notices",
    sectionDock: "Dock",
    sectionDetails: "Robot settings",
    sectionMaintenance: "Maintenance list",
    sectionDueMaintenance: "Due maintenance",
    sectionMap: "Map",
    sectionDiagnostics: "Technical diagnostics",
    kindVacuum: "Vacuum",
    kindMop: "Mop",
    kindCombo: "Vacuum and mop",
    kindUnknown: "Not specified",
    status: "Status",
    battery: "Battery",
    charging: "Charging state",
    cleaning: "Cleaning",
    progress: "Cleaning progress",
    area: "Cleaned area",
    duration: "Cleaning duration",
    last_start: "Last cleaning start",
    last_end: "Last cleaning end",
    map: "Map",
    vacuum_mode: "Vacuum mode",
    mop_mode: "Mop mode",
    mop_intensity: "Mop intensity",
    volume: "Volume",
    mop_attached: "Mop attached",
    water_tank_attached: "Water tank attached",
    water_shortage: "Water shortage",
    vacuum_error: "Vacuum error",
    dock: "Dock",
    dockHint: "Configure the cleaning dock's display, activities, levels, and settings.",
    dockDisplay: "Display",
    displayExpanded: "Expanded",
    displayCollapsed: "Collapsed",
    displayHidden: "Hidden",
    dockError: "Dock error",
    mopDrying: "Mop drying",
    dryingRemaining: "Drying time remaining",
    emptyingMode: "Emptying mode",
    childLock: "Child lock",
    cleanWaterTank: "Clean-water tank",
    dirtyWaterTank: "Dirty-water tank",
    cleaningSolution: "Cleaning solution",
    onMeaning: "Meaning of the “on” state",
    onUnknown: "As reported by Home Assistant",
    onOk: "OK",
    onWarning: "Warning",
    onActive: "Active",
    onInstalled: "Present / installed",
    onMissing: "Missing",
  },
} as const;

function cloneValue<T>(value: T): T {
  if (Array.isArray(value)) {
    return value.map((entry) => cloneValue(entry)) as T;
  }
  if (value !== null && typeof value === "object") {
    const clone: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value)) {
      clone[key] = cloneValue(entry);
    }
    return clone as T;
  }
  return value;
}

/** Keep every program behind an explicit confirmation, including copied items. */
function withConfirmedPrograms(config: VacuumCardConfig): VacuumCardConfig {
  const next = cloneValue(config);
  if (!next.programs) {
    return next;
  }
  const items = (next.programs.items ?? []).map((item) => ({
    ...item,
    guard: "confirm" as const,
  }));
  return {
    ...next,
    programs: { ...next.programs, guard: "confirm", items },
  };
}

function eventValue(event: Event): string {
  if (event instanceof CustomEvent) {
    const detail = event.detail as { value?: unknown } | null;
    if (typeof detail?.value === "string") {
      return detail.value;
    }
  }
  const target = event.currentTarget as HTMLInputElement | HTMLSelectElement | null;
  return typeof target?.value === "string" ? target.value : "";
}

// Home Assistant's picker rebuilds its list whenever the array is a new one.
const domainLists = new Map<string, string[]>();

function stableDomains(domains: string[]): string[] {
  const key = domains.join();
  const known = domainLists.get(key);
  if (known) return known;
  domainLists.set(key, domains);
  return domains;
}

// While typing, the preview is rebuilt only after a short pause.
const TYPING_DELAY_MS = 300;

// Entity pickers are expensive, so a form with many of them fills up step by
// step instead of blocking the page.
const PICKERS_PER_FRAME = 2;

/** Resolves after the next frame, but never waits for a hidden page. */
function nextFrame(): Promise<void> {
  return new Promise((resolve) => {
    const fallback = window.setTimeout(resolve, 100);
    window.requestAnimationFrame(() => {
      window.clearTimeout(fallback);
      window.setTimeout(resolve);
    });
  });
}

export class VacuumCardEditor extends LitElement {
  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _newProgramEntity: { state: true },
    _programMessage: { state: true },
    _openBlocks: { state: true },
  };

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
      --editor-accent: var(--primary-color, #4f8f83);
    }
    * { box-sizing: border-box; }
    .editor { display: grid; gap: 8px; }
    h3, p { margin: 0; }
    h3 { font: inherit; }
    .section {
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.24));
      border-radius: 12px;
      background: var(--card-background-color, var(--ha-card-background, transparent));
    }
    button.toggle {
      width: 100%;
      min-height: 60px;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 8px 14px;
      border-radius: 11px;
      background: transparent;
      color: inherit;
      font-weight: inherit;
      text-align: start;
    }
    button.toggle:hover { background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
    .toggle ha-icon { flex: none; color: var(--secondary-text-color); }
    .toggle-copy { flex: 1; min-width: 0; }
    .toggle-title, .toggle-summary { display: block; }
    .toggle-title { font-size: 1rem; font-weight: 500; line-height: 1.4; }
    .toggle-summary {
      overflow: hidden;
      color: var(--secondary-text-color);
      font-size: 0.82rem;
      line-height: 1.4;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .toggle-summary[data-tone="warning"], .toggle-summary[data-tone="critical"] {
      color: var(--primary-text-color);
      font-weight: 500;
    }
    .toggle-summary[data-tone]::before {
      content: "";
      display: inline-block;
      width: 8px;
      height: 8px;
      margin-inline-end: 6px;
      border-radius: 50%;
      background: var(--success-color, #43a047);
    }
    .toggle-summary[data-tone="info"]::before { background: var(--info-color, #039be5); }
    .toggle-summary[data-tone="warning"]::before { background: var(--warning-color, #ffa600); }
    .toggle-summary[data-tone="critical"]::before { background: var(--error-color, #db4437); }
    .toggle .chevron { transition: transform 150ms ease-in-out; }
    .toggle[aria-expanded="true"] .chevron { transform: rotate(180deg); }
    @media (prefers-reduced-motion: reduce) {
      .toggle .chevron { transition: none; }
    }
    .content { display: grid; gap: 14px; padding: 4px 14px 16px; }
    .hint, .empty, .source-note {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
      line-height: 1.4;
    }
    .field { display: grid; gap: 6px; min-width: 0; }
    label {
      color: var(--secondary-text-color);
      font-size: 0.79rem;
      font-weight: 600;
    }
    input:not([type="checkbox"]), select {
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      border: 1px solid var(--outline-color, var(--divider-color, #9a9a9a));
      border-radius: 10px;
      outline: none;
      background: var(--card-background-color, var(--ha-card-background, transparent));
      color: var(--primary-text-color);
      font: inherit;
    }
    input:not([type="checkbox"]):focus, select:focus {
      border-color: var(--editor-accent);
      box-shadow: 0 0 0 1px var(--editor-accent);
    }
    fieldset {
      min-width: 0;
      margin: 0;
      padding: 0;
      border: 0;
    }
    legend {
      margin-bottom: 8px;
      color: var(--primary-text-color);
      font-size: 0.9rem;
      font-weight: 650;
    }
    .choice-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
    }
    .checkbox-option {
      display: flex;
      min-height: 44px;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.24));
      border-radius: 10px;
      color: var(--primary-text-color);
      font-size: 0.88rem;
      font-weight: 500;
      cursor: pointer;
    }
    .checkbox-option:hover {
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 58%, transparent);
    }
    .checkbox-option:focus-within {
      border-color: var(--editor-accent);
      box-shadow: 0 0 0 1px var(--editor-accent);
    }
    .checkbox-option input {
      width: 20px;
      height: 20px;
      flex: 0 0 auto;
      margin: 0;
      accent-color: var(--editor-accent);
      cursor: pointer;
    }
    ha-entity-picker { display: block; width: 100%; }
    .picker-placeholder { min-height: 80px; color: var(--secondary-text-color); font-size: 0.875rem; }
    .program-list { display: grid; gap: 10px; }
    .maintenance-config-list { display: grid; gap: 8px; }
    .maintenance-config {
      border-radius: 12px;
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 60%, transparent);
    }
    .maintenance-config .toggle { min-height: 52px; padding-inline: 12px; }
    .maintenance-config .toggle-title { font-size: 0.92rem; }
    .maintenance-config .content { gap: 10px; padding-inline: 12px; }
    .pair {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      align-items: end;
      gap: 10px;
    }
    .choice-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 150px);
      align-items: center;
      gap: 12px;
    }
    .choice-row label { color: var(--primary-text-color); font-size: 0.88rem; font-weight: 500; }
    .choice-list { display: grid; gap: 8px; }
    .program {
      display: grid;
      gap: 12px;
      padding: 13px;
      border-radius: 12px;
      background: color-mix(in srgb, var(--secondary-background-color, #f1f1f1) 72%, transparent);
    }
    .program-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }
    .program-title {
      min-width: 0;
      font-size: 0.9rem;
      font-weight: 650;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .add-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: end;
      gap: 10px;
    }
    button {
      min-height: 40px;
      padding: 0 14px;
      border: 0;
      border-radius: 10px;
      background: var(--editor-accent);
      color: var(--text-primary-color, white);
      font: inherit;
      font-weight: 650;
      cursor: pointer;
    }
    button.secondary {
      min-height: 34px;
      padding: 0 10px;
      background: transparent;
      color: var(--error-color, #c62828);
    }
    button:not(.toggle):hover:not(:disabled) { filter: brightness(1.05); }
    button:focus-visible { outline: 2px solid var(--editor-accent); outline-offset: 2px; }
    button:disabled { cursor: default; opacity: 0.45; }
    .warning { color: var(--warning-color, #ad6700); font-size: 0.84rem; }
    @media (max-width: 600px) {
      .add-row, .choice-grid { grid-template-columns: 1fr; }
    }
  `;

  public hass?: HomeAssistant;
  private _config?: VacuumCardConfig;
  private _newProgramEntity = "";
  private _programMessage = "";
  private _openBlocks: ReadonlySet<string> = new Set(["basic"]);
  private _typingTimer: number | undefined;
  private _previewFirst = false;
  private _pickers: ReadonlySet<string> = new Set();
  private _nextPickers = new Set<string>();
  private _newPickers = 0;
  private _pickersWaiting = false;
  /** The configuration that Home Assistant already knows. */
  private _sharedConfig = "";

  public setConfig(config: VacuumCardConfig): void {
    // Frozen configs are valid input; never retain or mutate the caller's value.
    const next = withConfirmedPrograms(config);
    // Home Assistant echoes every change. Text that is still being typed is
    // newer, and an unchanged configuration needs no new form.
    const shared = JSON.stringify(next);
    if (this._typingTimer !== undefined || shared === this._sharedConfig) return;
    this._sharedConfig = shared;
    this._config = next;
    this._newProgramEntity = "";
    this._programMessage = "";
  }

  public override disconnectedCallback(): void {
    super.disconnectedCallback();
    window.clearTimeout(this._typingTimer);
    this._typingTimer = undefined;
  }

  /**
   * Home Assistant replaces `hass` on every state change in the whole system.
   * The form only shows names and readings of the configured entities.
   */
  protected override shouldUpdate(changed: PropertyValues<this>): boolean {
    if (changed.size !== 1 || !changed.has("hass")) return true;
    const previous = changed.get("hass");
    const current = this.hass;
    if (!previous || !current || !this._config) return true;
    if (
      previous.language !== current.language ||
      previous.locale !== current.locale ||
      previous.entities !== current.entities ||
      previous.devices !== current.devices
    ) return true;
    return [
      ...(this._config.maintenance?.items ?? []),
      ...(this._config.programs?.items ?? []),
    ].some(({ entity }) => entity && previous.states[entity] !== current.states[entity]);
  }

  /** Lets the preview show a change before this form is drawn again. */
  protected override async scheduleUpdate(): Promise<void> {
    if (this._previewFirst) {
      this._previewFirst = false;
      await nextFrame();
    }
    super.scheduleUpdate();
  }

  protected override updated(): void {
    this._pickers = this._nextPickers;
    if (this._pickersWaiting) void nextFrame().then(() => this.requestUpdate());
  }

  protected render(): TemplateResult {
    const config = this._config;
    if (!config) return html``;
    this._nextPickers = new Set();
    this._newPickers = 0;
    this._pickersWaiting = false;
    const t = TRANSLATIONS[this._language];
    const visibleSections = new Set(this._effectiveSectionOrder(config));
    if (config.alerts?.enabled === false) visibleSections.delete("alerts");
    if (config.alerts?.enabled === true) visibleSections.add("alerts");
    const view = config.view ?? "combined";
    const entityFields = this._entityFieldsForContext(view, visibleSections);
    const programs = config.programs?.items ?? [];
    const alertSources = ALERT_SOURCES.filter((source) => this._alertSourceConfigured(config, source));
    const maintenanceItems = (config.maintenance?.items ?? []).filter(
      (item) => view !== "dock" || item.kind?.startsWith("dock"),
    );
    const due = maintenanceItems.filter((item) => this._maintenanceLevel(item)).length;
    const sectionLabels = this._sectionLabels();
    const visibleLabels = this._sectionsForView(view)
      .filter((section) => visibleSections.has(section))
      .map((section) => sectionLabels[section]);
    const viewLabels: Record<string, string> = {
      combined: t.viewCombined, robot: t.viewRobot, dock: t.viewDock,
    };
    const dockEntities = Object.values(config.dock?.entities ?? {}).filter(Boolean).length;

    return html`
      <div class="editor">
        ${this._block("basic", "mdi:robot-vacuum", t.basic, viewLabels[view] ?? view, () =>
          this._renderBasics(config))}
        ${this._block(
          "visible-sections",
          "mdi:format-list-checks",
          t.content,
          visibleLabels.join(", ") || t.noSections,
          () => this._renderContent(config, view, visibleSections),
        )}
        ${view !== "dock" && visibleSections.has("programs")
          ? this._block(
              "programs",
              "mdi:playlist-play",
              t.programs,
              programs.length > 0
                ? t.programsSummary.replace("{count}", String(programs.length))
                : t.noPrograms,
              () => this._renderPrograms(programs),
            )
          : nothing}
        ${view !== "robot" && visibleSections.has("dock")
          ? this._block("dock", "mdi:home-map-marker", t.dock, this._selectedSummary(dockEntities, 8), () =>
              this._renderDock(config, view))
          : nothing}
        ${visibleSections.has("alerts")
          ? this._block(
              "alert-settings",
              "mdi:bell-outline",
              t.alertSettings,
              t.alertSummary.replace("{count}", String(alertSources.length)),
              () => this._renderAlertSettings(config, alertSources),
            )
          : nothing}
        ${(visibleSections.has("alerts") || visibleSections.has("maintenance")) && maintenanceItems.length > 0
          ? this._block(
              "maintenance-settings",
              "mdi:wrench-clock",
              t.maintenanceSettings,
              [
                t.maintenanceSummary.replace("{count}", String(maintenanceItems.length)),
                due > 0 ? t.maintenanceDue.replace("{count}", String(due)) : "",
              ].filter(Boolean).join(" · "),
              () => html`
                <p class="hint">
                  ${visibleSections.has("alerts") && config.alerts?.maintenance === false
                    ? t.maintenanceNoticeOff
                    : t.maintenanceSettingsHint}
                  ${maintenanceItems.some((item) =>
                    usesOperatingHours(this.hass?.states[item.entity], config.maintenance))
                    ? t.maintenanceHoursHint
                    : nothing}
                </p>
                ${this._renderMaintenanceTime(config, maintenanceItems)}
                <div class="maintenance-config-list">
                  ${maintenanceItems.map((item) => this._renderMaintenanceConfig(
                    item,
                    (config.maintenance?.items ?? []).indexOf(item),
                  ))}
                </div>`,
            )
          : nothing}
        ${entityFields.length > 0
          ? this._block(
              "entities",
              "mdi:shape-outline",
              t.entities,
              this._selectedSummary(
                entityFields.filter((field) => config.entities?.[field.key]).length,
                entityFields.length,
              ),
              () => html`
                <p class="hint">${t.entitiesHint}</p>
                ${entityFields.map((field) => this._entityPicker(
                  config.entities?.[field.key] ?? "",
                  field.domains,
                  t[field.key],
                  (value) => this._updateSemanticEntity(field.key, value),
                ))}`,
            )
          : nothing}
      </div>
    `;
  }

  /**
   * One collapsible block. Its content only exists while it is open: the many
   * entity pickers would otherwise delay every change of the preview.
   */
  private _block(
    id: string,
    icon: string,
    title: string,
    summary: string,
    content: () => TemplateResult,
  ): TemplateResult {
    return html`<section class="section">
      <h3 id="${id}-heading">${this._toggle(id, title, summary, icon)}</h3>
      ${this._openBlocks.has(id)
        ? html`<div class="content" id="${id}-content">${content()}</div>`
        : nothing}
    </section>`;
  }

  private _toggle(
    id: string,
    title: string,
    summary: string,
    icon?: string,
    tone?: AlertSeverity | "ok",
  ): TemplateResult {
    const open = this._openBlocks.has(id);
    return html`<button
      class="toggle"
      type="button"
      data-block=${id}
      aria-expanded=${String(open)}
      aria-controls=${open ? `${id}-content` : nothing}
      @click=${() => this._toggleBlock(id)}
    >
      ${icon ? html`<ha-icon icon=${icon} aria-hidden="true"></ha-icon>` : nothing}
      <span class="toggle-copy">
        <span class="toggle-title">${title}</span>
        <span class="toggle-summary" data-tone=${tone ?? nothing}>${summary}</span>
      </span>
      <ha-icon class="chevron" icon="mdi:chevron-down" aria-hidden="true"></ha-icon>
    </button>`;
  }

  private _toggleBlock(id: string): void {
    const open = new Set(this._openBlocks);
    if (!open.delete(id)) open.add(id);
    this._openBlocks = open;
  }

  private _selectedSummary(count: number, total: number): string {
    return TRANSLATIONS[this._language].selectedSummary
      .replace("{count}", String(count))
      .replace("{total}", String(Math.max(count, total)));
  }

  private _sectionLabels(): Record<SelectableSection, string> {
    const t = TRANSLATIONS[this._language];
    return {
      activity: t.sectionActivity,
      controls: t.sectionControls,
      programs: t.sectionPrograms,
      alerts: t.sectionAlerts,
      dock: t.sectionDock,
      details: t.sectionDetails,
      maintenance: t.sectionMaintenance,
      map: t.sectionMap,
      diagnostics: t.sectionDiagnostics,
    };
  }

  private _renderBasics(config: VacuumCardConfig): TemplateResult {
    const t = TRANSLATIONS[this._language];
    return html`
      <div class="field">
        ${this._entityPicker(config.entity ?? "", ["vacuum"], t.robot, (value) =>
          this._updateTopLevel("entity", value),
        )}
        ${!config.entity ? html`<span class="warning">${t.missingRobot}</span>` : nothing}
      </div>
      <div class="field">
        <label for="card-name">${t.name}</label>
        <input id="card-name" type="text" .value=${config.name ?? ""}
          @change=${this._flushTyping}
          @input=${(event: Event) => this._updateTopLevel("name", eventValue(event))} />
      </div>
      <div class="field">
        <label for="card-view">${t.view}</label>
        <select id="card-view" .value=${config.view ?? "combined"}
          @change=${(event: Event) => this._updateTopLevel("view", eventValue(event))}>
          ${this._unknownOption(config.view, VIEWS)}
          <option value="combined">${t.viewCombined}</option>
          <option value="robot">${t.viewRobot}</option>
          <option value="dock">${t.viewDock}</option>
        </select>
      </div>
      <div class="field">
        <label for="card-density">${t.density}</label>
        <select id="card-density" .value=${config.density ?? "auto"}
          @change=${(event: Event) => this._updateTopLevel("density", eventValue(event))}>
          ${this._unknownOption(config.density, DENSITIES)}
          <option value="auto">${t.densityAuto}</option>
          <option value="compact">${t.densityCompact}</option>
          <option value="comfortable">${t.densityComfortable}</option>
          <option value="detailed">${t.densityDetailed}</option>
        </select>
      </div>
      <div class="field">
        <label for="card-appearance">${t.appearance}</label>
        <select id="card-appearance"
          @change=${(event: Event) => this._updateTopLevel("appearance", eventValue(event))}>
          ${this._unknownOption(config.appearance, APPEARANCES)}
          <option value="adaptive" .selected=${config.appearance === undefined || config.appearance === "adaptive"}>
            ${t.appearanceAdaptive}
          </option>
          <option value="accent" .selected=${config.appearance === "accent"}>
            ${t.appearanceAccent}
          </option>
        </select>
      </div>
    `;
  }

  private _renderContent(
    config: VacuumCardConfig,
    view: VacuumView,
    visibleSections: ReadonlySet<string>,
  ): TemplateResult {
    const t = TRANSLATIONS[this._language];
    const overviewItems = new Set(this._effectiveOverviewItems(config));
    const sectionLabels = this._sectionLabels();
    const dueOption = visibleSections.has("alerts") && (config.maintenance?.items?.length ?? 0) > 0;
    return html`
      <fieldset aria-describedby="alerts-optional-note">
        <legend>${t.visibleSections}</legend>
        <div class="choice-grid">
          ${this._sectionsForView(view).map((section) => html`
            ${this._checkbox(`section-${section}`, sectionLabels[section], visibleSections.has(section),
              (checked) => this._updateSection(section, checked))}
            ${section === "alerts" && dueOption
              ? this._checkbox("alerts-maintenance", t.sectionDueMaintenance,
                  config.alerts?.maintenance !== false,
                  (checked) => this._updateMaintenanceNotices(checked))
              : nothing}
          `)}
        </div>
      </fieldset>
      <p class="hint" id="alerts-optional-note">${t.alertsOptional}</p>
      ${view === "dock" ? nothing : html`
        <fieldset aria-describedby="quick-info-hint">
          <legend id="quick-info-heading">${t.quickInfo}</legend>
          <div class="choice-grid">
            ${OVERVIEW_ITEMS.map((item) => this._checkbox(
              `overview-${item}`, t[item], overviewItems.has(item),
              (checked) => this._updateOverviewItem(item, checked),
            ))}
          </div>
        </fieldset>
        <p class="hint" id="quick-info-hint">${t.quickInfoHint}</p>`}
    `;
  }

  private _checkbox(
    id: string,
    label: string,
    checked: boolean,
    onChange: (checked: boolean) => void,
  ): TemplateResult {
    return html`<label class="checkbox-option" for=${id}>
      <input
        id=${id}
        type="checkbox"
        .checked=${checked}
        @change=${(event: Event) => onChange((event.currentTarget as HTMLInputElement).checked)}
      />
      <span>${label}</span>
    </label>`;
  }

  private _renderPrograms(programs: ProgramConfig[]): TemplateResult {
    const t = TRANSLATIONS[this._language];
    return html`
      <p class="hint">${t.programsHint}</p>
      ${programs.length === 0
        ? nothing
        : html`<div class="program-list">
            ${programs.map((program, index) => this._renderProgram(program, index))}
          </div>`}
      <div class="add-row">
        <div class="field">
          ${this._entityPicker(this._newProgramEntity, ["button"], t.chooseButton, (value) => {
            this._newProgramEntity = value;
            this._programMessage = "";
          })}
        </div>
        <button type="button" ?disabled=${!this._newProgramEntity} @click=${this._addProgram}>
          ${t.add}
        </button>
      </div>
      ${this._programMessage
        ? html`<p class="warning" role="status">${this._programMessage}</p>`
        : nothing}
    `;
  }

  private _renderAlertSettings(config: VacuumCardConfig, sources: AlertSource[]): TemplateResult {
    const t = TRANSLATIONS[this._language];
    return html`
      <p class="hint">${t.alertSettingsHint}</p>
      <div class="choice-list">
        ${sources.map((source) => html`<div class="choice-row">
          <label for="alert-severity-${source}">${t[`alert_${source}`]}</label>
          ${this._severitySelect(
            `alert-severity-${source}`,
            this._effectiveAlertSeverity(config, source),
            (severity) => this._updateAlertSeverity(source, severity),
          )}
        </div>`)}
      </div>
    `;
  }

  private _renderDock(config: VacuumCardConfig, view: VacuumView): TemplateResult {
    const t = TRANSLATIONS[this._language];
    const entities = config.dock?.entities;
    const simple: Array<[SimpleDockEntityKey, string[], string]> = [
      ["error", ["sensor"], t.dockError],
      ["mop_drying", ["binary_sensor"], t.mopDrying],
      ["drying_remaining", ["sensor"], t.dryingRemaining],
      ["emptying_mode", ["select"], t.emptyingMode],
      ["child_lock", ["switch"], t.childLock],
    ];
    return html`
      <p class="hint">${t.dockHint}</p>
      ${view === "dock" ? nothing : html`<div class="field">
        <label for="dock-display">${t.dockDisplay}</label>
        <select id="dock-display" .value=${config.dock?.display ?? "collapsed"}
          @change=${(event: Event) => this._updateDockDisplay(eventValue(event))}>
          ${this._unknownOption(config.dock?.display, DISPLAY_MODES)}
          <option value="expanded">${t.displayExpanded}</option>
          <option value="collapsed">${t.displayCollapsed}</option>
          <option value="hidden">${t.displayHidden}</option>
        </select>
      </div>`}
      ${this._renderBinaryDockField("clean_water_tank", entities?.clean_water_tank, t.cleanWaterTank)}
      ${this._renderBinaryDockField("dirty_water_tank", entities?.dirty_water_tank, t.dirtyWaterTank)}
      ${this._renderBinaryDockField("cleaning_solution", entities?.cleaning_solution, t.cleaningSolution)}
      ${simple.map(([key, domains, label]) => this._entityPicker(
        (entities?.[key] as string | undefined) ?? "",
        domains,
        label,
        (value) => this._updateSimpleDockEntity(key, value),
      ))}
    `;
  }

  private get _language(): Language {
    const language =
      this.hass?.locale?.language ?? this.hass?.language ?? globalThis.navigator?.language ?? "en";
    return language.toLowerCase().startsWith("de") ? "de" : "en";
  }

  private _entityPicker(
    value: string,
    domains: string[],
    label: string,
    onChange: (value: string) => void,
    key = label,
  ): TemplateResult {
    if (!this._pickers.has(key) && ++this._newPickers > PICKERS_PER_FRAME) {
      this._pickersWaiting = true;
      return html`<div class="picker-placeholder">${label}</div>`;
    }
    this._nextPickers.add(key);
    return html`<ha-entity-picker
      .hass=${this.hass}
      .value=${value}
      .label=${label}
      .includeDomains=${stableDomains(domains)}
      .allowCustomEntity=${true}
      @value-changed=${(event: Event) => onChange(eventValue(event))}
    ></ha-entity-picker>`;
  }

  private _unknownOption<T extends string>(
    value: string | undefined,
    knownValues: readonly T[],
  ): TemplateResult | typeof nothing {
    if (!value || knownValues.includes(value as T)) return nothing;
    return html`<option value=${value} .selected=${true}>
      ${TRANSLATIONS[this._language].unknownValue}: ${value}
    </option>`;
  }

  private _severitySelect(
    id: string,
    value: AlertSeverity,
    onChange: (severity: AlertSeverity) => void,
  ): TemplateResult {
    const t = TRANSLATIONS[this._language];
    return html`<select id=${id} .value=${value}
      @change=${(event: Event) => onChange(eventValue(event) as AlertSeverity)}>
      <option value="info">${t.severityInfo}</option>
      <option value="warning">${t.severityWarning}</option>
      <option value="critical">${t.severityCritical}</option>
    </select>`;
  }

  /** Only offered if a sensor reports a duration at all. */
  private _renderMaintenanceTime(
    config: VacuumCardConfig,
    items: MaintenanceItemConfig[],
  ): TemplateResult | typeof nothing {
    const durations = items.some((item) => usesOperatingHours(this.hass?.states[item.entity], {}));
    if (!durations) return nothing;
    const t = TRANSLATIONS[this._language];
    return html`<div class="field">
      <label for="maintenance-time">${t.maintenanceTime}</label>
      <select id="maintenance-time" .value=${config.maintenance?.time_unit ?? "hours"}
        @change=${(event: Event) =>
          this._updateMaintenanceTime(eventValue(event) as MaintenanceTimeUnit)}>
        <option value="hours">${t.maintenanceTimeHours}</option>
        <option value="sensor">${t.maintenanceTimeSensor}</option>
      </select>
    </div>`;
  }

  private _updateMaintenanceTime(unit: MaintenanceTimeUnit): void {
    if (!this._config || (unit !== "hours" && unit !== "sensor")) return;
    const next = cloneValue(this._config);
    next.maintenance = { ...(next.maintenance ?? {}), time_unit: unit };
    this._commit(next);
  }

  private _maintenanceLimits(item: MaintenanceItemConfig): { warning: number; critical: number } {
    return maintenanceLimits(item, this._config?.maintenance);
  }

  private _maintenanceSeverity(
    item: MaintenanceItemConfig,
    kind: "warning" | "critical",
  ): AlertSeverity {
    return item[`${kind}_severity`] ??
      this._effectiveAlertSeverity(this._config!, `maintenance_${kind}`);
  }

  private _maintenanceValue(item: MaintenanceItemConfig): number {
    return maintenanceValue(this.hass?.states[item.entity], this._config?.maintenance) ?? Number.NaN;
  }

  /** The level that the current reading reaches, if any. */
  private _maintenanceLevel(item: MaintenanceItemConfig): AlertSeverity | undefined {
    const value = this._maintenanceValue(item);
    const { warning, critical } = this._maintenanceLimits(item);
    if (value <= critical) return this._maintenanceSeverity(item, "critical");
    return value <= warning ? this._maintenanceSeverity(item, "warning") : undefined;
  }

  /** "16 hours left", so the thresholds can be compared with the reading. */
  private _currentReading(item: MaintenanceItemConfig): string {
    const t = TRANSLATIONS[this._language];
    const entity = this.hass?.states[item.entity];
    const value = this._maintenanceValue(item);
    if (!this.hass || !entity || !Number.isFinite(value)) return t.noValue;
    return value <= 0
      ? t.overdue
      : t.remaining.replace(
          "{value}",
          usesOperatingHours(entity, this._config?.maintenance)
            ? formatOperatingHours(this.hass, value)
            : formatRemaining(this.hass, entity) ?? entityState(this.hass, entity),
        );
  }

  private _renderMaintenanceConfig(item: MaintenanceItemConfig, index: number): TemplateResult {
    const t = TRANSLATIONS[this._language];
    const entity = this.hass?.states[item.entity];
    const name = item.name || entity?.attributes.friendly_name || item.entity;
    const rawUnit = usesOperatingHours(entity, this._config?.maintenance)
      ? "h"
      : entity?.attributes.unit_of_measurement;
    const unit = rawUnit ? (t as Record<string, string>)[`unit_${rawUnit}`] ?? rawUnit : "";
    const limits = this._maintenanceLimits(item);
    const id = `maintenance-item-${index}`;
    const tone = Number.isFinite(this._maintenanceValue(item))
      ? this._maintenanceLevel(item) ?? "ok"
      : undefined;

    return html`<article class="maintenance-config">
      ${this._toggle(id, name, this._currentReading(item), undefined, tone)}
      ${this._openBlocks.has(id)
        ? html`<div class="content" id="${id}-content">
            ${(["warning", "critical"] as const).map((kind) => html`<div class="pair">
              <div class="field">
                <label for="maintenance-${kind}-${index}">${t[`${kind}Below`]}${unit ? ` (${unit})` : ""}</label>
                <input id="maintenance-${kind}-${index}" type="number" step="any"
                  .value=${String(limits[kind])}
                  @change=${(event: Event) =>
                    this._updateMaintenanceItemNumber(index, `${kind}_below`, eventValue(event))} />
              </div>
              <div class="field">
                <label for="maintenance-${kind}-severity-${index}">${t[`${kind}Severity`]}</label>
                ${this._severitySelect(
                  `maintenance-${kind}-severity-${index}`,
                  this._maintenanceSeverity(item, kind),
                  (next) => this._updateMaintenanceItemSeverity(index, `${kind}_severity`, next),
                )}
              </div>
            </div>`)}
          </div>`
        : nothing}
    </article>`;
  }

  private _effectiveAlertSeverity(config: VacuumCardConfig, source: AlertSource): AlertSeverity {
    return config.alerts?.severities?.[source] ?? DEFAULT_ALERT_SEVERITIES[source];
  }

  private _alertSourceConfigured(config: VacuumCardConfig, source: AlertSource): boolean {
    const view = config.view ?? "combined";
    if (source === "robot_unavailable" || source === "robot_offline") return view !== "dock";
    if (source === "vacuum_error") return view !== "dock" && Boolean(config.entities?.vacuum_error);
    if (source === "water_shortage") return view !== "dock" && Boolean(config.entities?.water_shortage);
    if (source === "dock_error") return view !== "robot" && Boolean(config.dock?.entities?.error);
    if (source === "dock_clean_water_tank") {
      return view !== "robot" && Boolean(config.dock?.entities?.clean_water_tank);
    }
    if (source === "dock_dirty_water_tank") {
      return view !== "robot" && Boolean(config.dock?.entities?.dirty_water_tank);
    }
    if (source === "dock_cleaning_solution") {
      return view !== "robot" && Boolean(config.dock?.entities?.cleaning_solution);
    }
    return config.alerts?.maintenance !== false && (config.maintenance?.items?.length ?? 0) > 0;
  }

  private _renderProgram(program: ProgramConfig, index: number): TemplateResult {
    const t = TRANSLATIONS[this._language];
    const sourceName =
      program.name ||
      (program.entity ? this.hass?.states[program.entity]?.attributes.friendly_name : undefined) ||
      program.entity ||
      `${t.program} ${index + 1}`;
    const runtimeKind = program.kind as string | undefined;

    return html`<article class="program">
      <div class="program-head">
        <span class="program-title" title=${sourceName}>${sourceName}</span>
        <button class="secondary" type="button" aria-label="${t.remove}: ${sourceName}"
          @click=${() => this._removeProgram(index)}>${t.remove}</button>
      </div>
        <div class="field">
          ${program.action && !program.entity
            ? html`<span class="source-note">Home Assistant action</span>`
            : this._entityPicker(program.entity ?? "", ["button"], t.chooseButton, (value) =>
                this._updateProgramEntity(index, value), `program-${index}`)}
        </div>
        <div class="field">
          <label for="program-name-${index}">${t.programName}</label>
          <input id="program-name-${index}" type="text" .value=${program.name ?? ""}
            @change=${this._flushTyping}
            @input=${(event: Event) => this._updateProgramName(index, eventValue(event))} />
        </div>
        <div class="field">
          <label for="program-kind-${index}">${t.kind}</label>
          <select id="program-kind-${index}" .value=${runtimeKind ?? "unknown"}
            @change=${(event: Event) => this._updateProgram(index, { kind: eventValue(event) as TaskKind })}>
            ${this._unknownOption(runtimeKind, PROGRAM_KINDS)}
            <option value="vacuum">${t.kindVacuum}</option>
            <option value="mop">${t.kindMop}</option>
            <option value="combo">${t.kindCombo}</option>
            <option value="unknown">${t.kindUnknown}</option>
          </select>
        </div>
    </article>`;
  }

  private _renderBinaryDockField(
    key: BinaryDockEntityKey,
    config: string | BinaryEntityConfig | undefined,
    label: string,
  ): TemplateResult {
    const t = TRANSLATIONS[this._language];
    const entityId = typeof config === "string" ? config : config?.entity ?? "";
    const runtimeOnMeaning = typeof config === "object"
      ? config.on_is as string | undefined
      : undefined;
    const onMeaning = runtimeOnMeaning ?? "unknown";

    return html`<div class="field">
      ${this._entityPicker(entityId, ["binary_sensor"], label, (value) =>
        this._updateBinaryDockEntity(key, value))}
      <label for="dock-${key}-on-is">${t.onMeaning}</label>
      <select id="dock-${key}-on-is" .value=${onMeaning} ?disabled=${!entityId}
        @change=${(event: Event) =>
          this._updateBinaryDockMeaning(key, eventValue(event) as BinaryOnMeaning)}>
        ${this._unknownOption(runtimeOnMeaning, BINARY_ON_MEANINGS)}
        <option value="unknown">${t.onUnknown}</option>
        <option value="ok">${t.onOk}</option>
        <option value="warning">${t.onWarning}</option>
        <option value="active">${t.onActive}</option>
        <option value="installed">${t.onInstalled}</option>
        <option value="missing">${t.onMissing}</option>
      </select>
    </div>`;
  }

  private _effectiveOverviewItems(config: VacuumCardConfig): readonly OverviewItem[] {
    if (config.overview?.items !== undefined) return config.overview.items;
    return config.density === "compact" ? ["battery"] : ["battery", "progress"];
  }

  private _defaultSectionOrder(view: VacuumView, density?: Density): readonly string[] {
    if (view === "dock") return DOCK_SECTION_ORDER;
    if (view === "robot" || density === "compact") return ROBOT_SECTION_ORDER;
    return COMBINED_SECTION_ORDER;
  }

  private _effectiveSectionOrder(config: VacuumCardConfig): readonly string[] {
    if (config.sections?.order !== undefined) return config.sections.order;
    return this._defaultSectionOrder(config.view ?? "combined", config.density);
  }

  private _sectionsForView(view: VacuumView): readonly SelectableSection[] {
    if (view === "dock") return ["alerts", "dock", "maintenance", "diagnostics"];
    if (view === "robot") {
      return ["activity", "controls", "programs", "alerts", "details", "maintenance", "map", "diagnostics"];
    }
    return SELECTABLE_SECTIONS;
  }

  private _entityFieldsForContext(
    view: VacuumView,
    visibleSections: ReadonlySet<string>,
  ): EntityFieldDefinition[] {
    if (view === "dock") return [];
    const keys = new Set<SemanticEntityKey>(["status", "battery", "charging", "cleaning"]);
    if (visibleSections.has("activity")) {
      for (const key of ["progress", "area", "duration"] as const) keys.add(key);
    }
    if (visibleSections.has("details")) {
      for (const key of ["last_start", "last_end", "vacuum_mode", "mop_mode", "mop_intensity", "volume"] as const) {
        keys.add(key);
      }
    }
    if (visibleSections.has("map")) keys.add("map");
    if (visibleSections.has("alerts")) {
      keys.add("water_shortage");
      keys.add("vacuum_error");
    }
    if (visibleSections.has("programs")) {
      keys.add("mop_attached");
      keys.add("water_tank_attached");
    }
    return ENTITY_FIELDS.filter((field) => keys.has(field.key));
  }

  private _updateOverviewItem(item: OverviewItem, enabled: boolean): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const current = this._effectiveOverviewItems(config) as readonly string[];
    const selected = new Set(current);
    if (enabled) selected.add(item);
    else selected.delete(item);

    const knownItems = OVERVIEW_ITEMS.filter((candidate) => selected.has(candidate));
    const unknownItems = current.filter(
      (candidate, index) =>
        !OVERVIEW_ITEMS.includes(candidate as OverviewItem) && current.indexOf(candidate) === index,
    );
    next.overview = {
      ...(next.overview ?? {}),
      items: [...knownItems, ...unknownItems] as OverviewItem[],
    };
    this._commit(next);
  }

  private _updateSection(section: SelectableSection, enabled: boolean): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const current = this._effectiveSectionOrder(config);
    const selected = new Set(current);
    if (enabled) selected.add(section);
    else selected.delete(section);

    const knownSections = ALL_SECTION_ORDER.filter((candidate) => selected.has(candidate));
    const unknownSections = current.filter(
      (candidate, index) =>
        !ALL_SECTION_ORDER.includes(candidate as (typeof ALL_SECTION_ORDER)[number]) &&
        current.indexOf(candidate) === index,
    );
    next.sections = {
      ...(next.sections ?? {}),
      order: [...knownSections, ...unknownSections],
    };
    if (section === "alerts") {
      next.alerts = { ...(next.alerts ?? {}), enabled };
    }
    this._commit(next);
  }

  private _updateMaintenanceNotices(enabled: boolean): void {
    if (!this._config) return;
    const next = cloneValue(this._config);
    next.alerts = { ...(next.alerts ?? {}), maintenance: enabled };
    this._commit(next);
  }

  private _updateAlertSeverity(source: AlertSource, severity: AlertSeverity): void {
    const config = this._config;
    if (!config || !ALERT_SEVERITIES.includes(severity)) return;
    const next = cloneValue(config);
    next.alerts = {
      ...(next.alerts ?? {}),
      severities: {
        ...(next.alerts?.severities ?? {}),
        [source]: severity,
      },
    };
    this._commit(next);
  }

  private _updateMaintenanceItemNumber(
    index: number,
    key: "warning_below" | "critical_below",
    rawValue: string,
  ): void {
    const config = this._config;
    if (!config?.maintenance?.items?.[index]) return;
    const next = cloneValue(config);
    const item = next.maintenance!.items![index]!;
    if (rawValue.trim() === "") {
      delete item[key];
    } else {
      const value = Number(rawValue);
      if (!Number.isFinite(value)) return;
      item[key] = value;
      const { warning, critical } = maintenanceLimits(item, next.maintenance);
      if (critical > warning) {
        if (key === "warning_below") item.critical_below = value;
        else item.warning_below = value;
      }
    }
    this._commit(next);
  }

  private _updateMaintenanceItemSeverity(
    index: number,
    key: "warning_severity" | "critical_severity",
    severity: AlertSeverity,
  ): void {
    const config = this._config;
    if (!config?.maintenance?.items?.[index] || !ALERT_SEVERITIES.includes(severity)) return;
    const next = cloneValue(config);
    next.maintenance!.items![index]![key] = severity;
    this._commit(next);
  }

  private _updateTopLevel(
    key: "entity" | "name" | "view" | "density" | "appearance",
    value: string,
  ): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    if (key === "name") {
      if (value) next.name = value;
      else delete next.name;
    } else if (key === "entity") {
      next.entity = value;
    } else if (key === "view") {
      const view = value as VacuumView;
      next.view = view;
      next.sections = {
        ...(next.sections ?? {}),
        order: [...this._defaultSectionOrder(view, next.density)],
      };
    } else if (key === "density") {
      next.density = value as Density;
    } else {
      next.appearance = value as Appearance;
    }
    this._commit(next, key === "name");
  }

  private _updateSemanticEntity(key: SemanticEntityKey, value: string): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const entities = { ...(next.entities ?? {}) } as SemanticEntitiesConfig & Record<string, unknown>;
    if (value) entities[key] = value;
    else delete entities[key];
    if (Object.keys(entities).length > 0) next.entities = entities;
    else delete next.entities;
    this._commit(next);
  }

  private _updateDockDisplay(value: string): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    next.dock = { ...(next.dock ?? {}), display: value as DisplayMode };
    this._commit(next);
  }

  private _updateSimpleDockEntity(key: SimpleDockEntityKey, value: string): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const dock = { ...(next.dock ?? {}) };
    const entities = {
      ...(dock.entities ?? {}),
    } as DockEntitiesConfig & Record<string, unknown>;
    if (value) entities[key] = value;
    else delete entities[key];
    this._replaceDockEntities(next, dock, entities);
  }

  private _updateBinaryDockEntity(key: BinaryDockEntityKey, value: string): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const dock = { ...(next.dock ?? {}) };
    const entities = {
      ...(dock.entities ?? {}),
    } as DockEntitiesConfig & Record<string, unknown>;
    const current = entities[key];

    if (value) {
      const currentConfig = typeof current === "object" && current !== null
        ? current as BinaryEntityConfig & Record<string, unknown>
        : undefined;
      entities[key] = {
        ...(currentConfig ?? {}),
        entity: value,
        on_is: currentConfig?.on_is ?? "unknown",
      };
    } else {
      delete entities[key];
    }
    this._replaceDockEntities(next, dock, entities);
  }

  private _updateBinaryDockMeaning(key: BinaryDockEntityKey, onIs: BinaryOnMeaning): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const dock = { ...(next.dock ?? {}) };
    const entities = {
      ...(dock.entities ?? {}),
    } as DockEntitiesConfig & Record<string, unknown>;
    const current = entities[key];
    const entityId = typeof current === "string"
      ? current
      : typeof current === "object" && current !== null
        ? (current as BinaryEntityConfig).entity
        : undefined;
    if (!entityId) return;
    const currentConfig = typeof current === "object" && current !== null
      ? current as BinaryEntityConfig & Record<string, unknown>
      : {};
    entities[key] = { ...currentConfig, entity: entityId, on_is: onIs };
    this._replaceDockEntities(next, dock, entities);
  }

  private _replaceDockEntities(
    config: VacuumCardConfig,
    dock: NonNullable<VacuumCardConfig["dock"]>,
    entities: DockEntitiesConfig & Record<string, unknown>,
  ): void {
    if (Object.keys(entities).length > 0) dock.entities = entities;
    else delete dock.entities;
    config.dock = dock;
    this._commit(config);
  }

  private _addProgram = (): void => {
    const config = this._config;
    const entity = this._newProgramEntity;
    if (!config || !entity) return;
    const existing = config.programs?.items ?? [];
    if (existing.some((program) => program.entity === entity)) {
      this._programMessage = TRANSLATIONS[this._language].duplicateProgram;
      return;
    }
    const program: ProgramConfig = { entity, guard: "confirm", kind: "unknown" };
    const friendlyName = this.hass?.states[entity]?.attributes.friendly_name;
    if (friendlyName) program.name = friendlyName;
    const next = cloneValue(config);
    next.programs = {
      ...(next.programs ?? {}),
      guard: "confirm",
      items: [...(next.programs?.items ?? []), program],
    };
    this._newProgramEntity = "";
    this._programMessage = "";
    this._commit(next);
  };

  private _removeProgram(index: number): void {
    const config = this._config;
    if (!config?.programs) return;
    const next = cloneValue(config);
    const items = [...(next.programs?.items ?? [])];
    items.splice(index, 1);
    next.programs = { ...next.programs, guard: "confirm", items };
    this._commit(next);
  }

  private _updateProgram(index: number, patch: Partial<ProgramConfig>): void {
    const config = this._config;
    const current = config?.programs?.items?.[index];
    if (!config || !current) return;
    const next = cloneValue(config);
    const items = [...(next.programs?.items ?? [])];
    const updated: ProgramConfig = { ...items[index], ...patch, guard: "confirm" };
    items[index] = updated;
    next.programs = { ...(next.programs ?? {}), guard: "confirm", items };
    this._commit(next);
  }

  private _updateProgramName(index: number, name: string): void {
    const config = this._config;
    const current = config?.programs?.items?.[index];
    if (!config || !current) return;
    const updated = cloneValue(current);
    if (name) updated.name = name;
    else delete updated.name;
    updated.guard = "confirm";
    this._replaceProgram(index, updated, true);
  }

  private _updateProgramEntity(index: number, entity: string): void {
    const config = this._config;
    const current = config?.programs?.items?.[index];
    if (!config || !current) return;
    const updated = cloneValue(current);
    if (entity) {
      updated.entity = entity;
      delete updated.action;
    } else delete updated.entity;
    updated.guard = "confirm";
    this._replaceProgram(index, updated);
  }

  private _replaceProgram(index: number, program: ProgramConfig, typing = false): void {
    const config = this._config;
    if (!config) return;
    const next = cloneValue(config);
    const items = [...(next.programs?.items ?? [])];
    items[index] = program;
    next.programs = { ...(next.programs ?? {}), guard: "confirm", items };
    this._commit(next, typing);
  }

  private _commit(config: VacuumCardConfig, typing = false): void {
    window.clearTimeout(this._typingTimer);
    this._typingTimer = undefined;
    this._config = withConfirmedPrograms(config);
    if (typing) this._typingTimer = window.setTimeout(this._flushTyping, TYPING_DELAY_MS);
    else this._share();
  }

  private _flushTyping = (): void => {
    if (this._typingTimer === undefined) return;
    window.clearTimeout(this._typingTimer);
    this._typingTimer = undefined;
    this._share();
  };

  private _share(): void {
    if (!this._config) return;
    // Every event makes Home Assistant rebuild the preview.
    const shared = JSON.stringify(this._config);
    if (shared === this._sharedConfig) return;
    this._sharedConfig = shared;
    this._previewFirst = this.hasUpdated;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: cloneValue(this._config) },
      bubbles: true,
      composed: true,
    }));
  }
}

if (!customElements.get("vacuum-control-card-editor")) {
  customElements.define("vacuum-control-card-editor", VacuumCardEditor);
}

declare global {
  interface HTMLElementTagNameMap {
    "vacuum-control-card-editor": VacuumCardEditor;
  }
}
