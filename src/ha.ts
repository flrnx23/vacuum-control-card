import { localize } from "./localize";
import type {
  DashboardActionConfig,
  HassEntity,
  HomeAssistant,
} from "./types";

export const VacuumFeature = {
  PAUSE: 4,
  STOP: 8,
  RETURN_HOME: 16,
  LOCATE: 512,
  START: 8192,
} as const;

export function supportsFeature(entity: HassEntity | undefined, feature: number): boolean {
  if (!entity) return false;
  const supported = Number(entity.attributes.supported_features ?? 0);
  return Number.isFinite(supported) && (supported & feature) !== 0;
}

export function stateIs(entity: HassEntity | undefined, ...states: string[]): boolean {
  return Boolean(entity && states.includes(entity.state.toLowerCase()));
}

export function entityName(hass: HomeAssistant, entity: HassEntity | undefined): string {
  if (!entity) return "";
  if (hass.formatEntityName) {
    try {
      return hass.formatEntityName(entity, { type: "entity" });
    } catch {
      // Fall through for older Home Assistant frontends.
    }
  }
  return entity.attributes.friendly_name ?? entity.entity_id;
}

/**
 * Formats the current state, or another possible `state` of the same entity
 * such as a select option, with Home Assistant's translations.
 */
export function entityState(
  hass: HomeAssistant,
  entity: HassEntity | undefined,
  state?: string,
): string {
  if (!entity) return "";
  if (hass.formatEntityState) {
    try {
      return state === undefined
        ? hass.formatEntityState(entity)
        : hass.formatEntityState(entity, state);
    } catch {
      // Fall through for older Home Assistant frontends.
    }
  }
  const unit = entity.attributes.unit_of_measurement;
  const value = state ?? entity.state;
  return unit ? `${value} ${unit}` : value;
}

/**
 * Formats a timestamp with the language, clock and time zone of the Home
 * Assistant profile. Today's timestamps are reduced to the time of day.
 */
export function formatTimestamp(
  hass: HomeAssistant,
  timestamp: string | undefined,
  now = new Date(),
): string | undefined {
  const date = new Date(timestamp ?? "");
  if (Number.isNaN(date.getTime())) return undefined;
  const { language, time_format: clock, time_zone: zone } = hass.locale ?? {};
  const base: Intl.DateTimeFormatOptions = {
    ...(zone === "server" && hass.config?.time_zone ? { timeZone: hass.config.time_zone } : {}),
  };
  const time: Intl.DateTimeFormatOptions = {
    ...base,
    hour: "numeric",
    minute: "2-digit",
    ...(clock === "12" || clock === "24" ? { hourCycle: clock === "12" ? "h12" : "h23" } : {}),
  };
  const format = (options: Intl.DateTimeFormatOptions, value: Date) =>
    new Intl.DateTimeFormat(
      clock === "system" ? undefined : language ?? hass.language,
      options,
    ).format(value);
  try {
    const day: Intl.DateTimeFormatOptions = { ...base, dateStyle: "short" };
    return format(day, date) === format(day, now)
      ? format(time, date)
      : format({ ...time, day: "numeric", month: "short" }, date);
  } catch {
    // Unknown language tags or time zones must not break the card.
    return undefined;
  }
}

const UNIT_MINUTES: Readonly<Record<string, number>> = { s: 1 / 60, min: 1, h: 60, d: 1440 };

/**
 * Formats the rest of a duration in words, e.g. "16 hours". Home Assistant
 * writes 0.67 days as "0d 16h", which is easily read as 16 days.
 */
export function formatRemaining(
  hass: HomeAssistant,
  entity: HassEntity,
): string | undefined {
  const factor = UNIT_MINUTES[entity.attributes.unit_of_measurement ?? ""];
  const value = entity.state.trim() === "" ? Number.NaN : Number(entity.state);
  if (!factor || !Number.isFinite(value) || value <= 0) return undefined;
  const language = hass.locale?.language ?? hass.language;
  const format = (amount: number, unit: string, fraction = 0) =>
    new Intl.NumberFormat(language, {
      style: "unit",
      unit,
      unitDisplay: "long",
      maximumFractionDigits: fraction,
    }).format(amount);
  const minutes = Math.max(1, Math.round(value * factor));
  try {
    if (minutes >= 2 * UNIT_MINUTES.d!) {
      const days = minutes / UNIT_MINUTES.d!;
      return format(days, "day", days < 10 ? 1 : 0);
    }
    if (minutes >= 3 * UNIT_MINUTES.h!) return format(minutes / UNIT_MINUTES.h!, "hour");
    const hours = Math.floor(minutes / UNIT_MINUTES.h!);
    const rest = minutes % UNIT_MINUTES.h!;
    return [
      hours > 0 ? format(hours, "hour") : "",
      rest > 0 || hours === 0 ? format(rest, "minute") : "",
    ].filter(Boolean).join(" ");
  } catch {
    // Unknown language tags must not break the card.
    return undefined;
  }
}

/** "16 operating hours"; rounded up so that it never looks due too early. */
export function formatOperatingHours(hass: HomeAssistant, hours: number): string {
  const tenths = Math.round(hours * 10) / 10;
  const value = tenths < 10 ? tenths : Math.ceil(tenths);
  if (value < 1) return localize(hass, "maintenance.under_one_hour");
  if (value === 1) return localize(hass, "maintenance.hour");
  let text = String(value);
  try {
    text = new Intl.NumberFormat(hass.locale?.language ?? hass.language).format(value);
  } catch {
    // Unknown language tags must not break the card.
  }
  return localize(hass, "maintenance.hours", { value: text });
}

export function fireMoreInfo(host: HTMLElement, entityId: string): void {
  host.dispatchEvent(
    new CustomEvent("hass-more-info", {
      bubbles: true,
      composed: true,
      detail: { entityId },
    }),
  );
}

export function fireHassAction(
  host: HTMLElement,
  action: DashboardActionConfig,
  entity?: string,
): void {
  host.dispatchEvent(
    new CustomEvent("hass-action", {
      bubbles: true,
      composed: true,
      detail: {
        config: {
          ...(entity ? { entity } : {}),
          tap_action: action,
        },
        action: "tap",
      },
    }),
  );
}

export function resolveEntityPicture(hass: HomeAssistant, entity: HassEntity): string | undefined {
  let picture = entity.attributes.entity_picture;
  if (!picture) return undefined;
  // The URL of an image entity stays the same when its content changes. Its
  // state is the time of the last update, so appending it (as Home Assistant's
  // own image card does) makes the browser load the new picture.
  if (entity.entity_id.startsWith("image.")) {
    const separator = picture.includes("?") ? "&" : "?";
    picture = `${picture}${separator}state=${encodeURIComponent(entity.state)}`;
  }
  if (/^https?:\/\//i.test(picture)) return picture;
  return hass.hassUrl ? hass.hassUrl(picture) : picture;
}

export function booleanState(entity: HassEntity | undefined): boolean | undefined {
  if (!entity || stateIs(entity, "unknown", "unavailable")) return undefined;
  if (stateIs(entity, "on", "true", "yes", "1", "active", "connected", "home")) return true;
  if (stateIs(entity, "off", "false", "no", "0", "inactive", "disconnected", "not_home")) return false;
  return undefined;
}
