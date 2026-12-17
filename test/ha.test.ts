import { describe, expect, it } from "vitest";

import { formatRemaining, formatTimestamp } from "../src/ha";
import type { HomeAssistant } from "../src/types";

function hass(overrides: Partial<HomeAssistant> = {}): HomeAssistant {
  return {
    language: "de",
    locale: { language: "de", time_format: "24", time_zone: "server" },
    config: { time_zone: "Europe/Berlin" },
    states: {},
    callService: async () => undefined,
    ...overrides,
  };
}

describe("formatTimestamp", () => {
  const now = new Date("2026-08-10T18:00:00Z");

  it("shows only the time of day for today in the server time zone", () => {
    expect(formatTimestamp(hass(), "2026-08-10T12:32:00Z", now)).toBe("14:32");
    // 23:30 UTC on the previous day is already today in Berlin.
    expect(formatTimestamp(hass(), "2026-08-09T23:30:00Z", now)).toMatch(/^0?1:30$/u);
  });

  it("adds the date for older timestamps", () => {
    const text = formatTimestamp(hass(), "2026-08-08T12:32:00Z", now);
    expect(text).toContain("8. Aug");
    expect(text).toContain("14:32");
  });

  it("respects the clock of the profile", () => {
    const text = formatTimestamp(hass({
      language: "en",
      locale: { language: "en", time_format: "12", time_zone: "server" },
    }), "2026-08-10T12:32:00Z", now);
    expect(text).toMatch(/^2:32\sPM$/u);
  });

  it("returns nothing for missing or invalid values", () => {
    expect(formatTimestamp(hass(), undefined, now)).toBeUndefined();
    expect(formatTimestamp(hass(), "not a date", now)).toBeUndefined();
    expect(formatTimestamp(
      hass({ config: { time_zone: "Not/AZone" } }),
      "2026-08-10T12:32:00Z",
      now,
    )).toBeUndefined();
  });
});

describe("formatRemaining", () => {
  const remaining = (state: string, unit: string, language = "de") =>
    formatRemaining(hass({ language, locale: { language } }), {
      entity_id: "sensor.rest",
      state,
      attributes: { unit_of_measurement: unit },
      last_changed: "",
      last_updated: "",
    });

  it.each([
    ["31.4", "d", "31 Tage"],
    ["9.3", "d", "9,3 Tage"],
    ["0.6667", "d", "16 Stunden"],
    ["47", "h", "47 Stunden"],
    ["84", "min", "1 Stunde 24 Minuten"],
    ["120", "min", "2 Stunden"],
    ["30", "s", "1 Minute"],
  ])("writes %s %s in words", (state, unit, expected) => {
    expect(remaining(state, unit)).toBe(expected);
  });

  it("uses the language of the profile and skips everything else", () => {
    expect(remaining("0.6667", "d", "en")).toBe("16 hours");
    expect(remaining("12", "%")).toBeUndefined();
    expect(remaining("0", "d")).toBeUndefined();
    expect(remaining("unknown", "d")).toBeUndefined();
  });
});
