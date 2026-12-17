import { describe, expect, it } from "vitest";

import { normalizeConfig } from "../src/config";
import { computeLayoutProfile, estimateCardHeight, usesSingleRow } from "../src/layout";
import type { ProgramConfig, VacuumCardConfig } from "../src/types";

function compactConfig(
  overrides: Partial<VacuumCardConfig> = {},
) {
  return normalizeConfig({
    type: "custom:vacuum-control-card",
    entity: "vacuum.test_robot",
    density: "compact",
    ...overrides,
  });
}

function programs(count: number, hidden: number[] = []): ProgramConfig[] {
  return Array.from({ length: count }, (_, index) => ({
    entity: `button.program_${index + 1}`,
    hidden: hidden.includes(index),
  }));
}

describe("computeLayoutProfile", () => {
  it("uses the compact 6x2 baseline for a minimal card", () => {
    expect(computeLayoutProfile(compactConfig())).toEqual({
      rows: 2,
      columns: 6,
      min_rows: 1,
      min_columns: 6,
    });
  });

  it("includes the first row of up to four visible controls in the compact baseline", () => {
    const allControls = computeLayoutProfile(compactConfig());
    const noControls = computeLayoutProfile(compactConfig({
      controls: {
        start_pause: false,
        stop: false,
        return_home: false,
        locate: false,
      },
    }));

    expect(allControls.rows).toBe(2);
    expect(noControls.rows).toBe(2);
  });

  it("allocates at most three visible programs per additional row", () => {
    const three = computeLayoutProfile(compactConfig({ programs: { items: programs(3) } }));
    const four = computeLayoutProfile(compactConfig({ programs: { items: programs(4) } }));
    const oneHidden = computeLayoutProfile(compactConfig({
      programs: { items: programs(4, [3]) },
    }));

    expect(three.rows).toBe(3);
    expect(four.rows).toBe(4);
    expect(oneHidden.rows).toBe(3);
  });

  it("counts only selected, configured non-battery overview metrics", () => {
    const entities = {
      progress: "sensor.robot_progress",
      area: "sensor.robot_area",
      duration: "sensor.robot_duration",
    };

    expect(computeLayoutProfile(compactConfig({ entities })).rows).toBe(2);
    expect(computeLayoutProfile(compactConfig({
      entities,
      overview: { items: ["battery", "progress", "area", "duration"] },
    })).rows).toBe(3);
    expect(computeLayoutProfile(compactConfig({
      entities: { progress: entities.progress },
      overview: { items: ["progress"] },
    })).rows).toBe(3);
    expect(computeLayoutProfile(compactConfig({
      entities,
      overview: { items: ["battery"] },
    })).rows).toBe(2);
  });

  it("does not reserve overview space when the activity section is absent", () => {
    const profile = computeLayoutProfile(compactConfig({
      entities: { progress: "sensor.robot_progress" },
      overview: { items: ["progress"] },
      sections: { order: ["controls", "alerts"] },
    }));

    expect(profile.rows).toBe(2);
  });

  it("does not add a row for alerts because compact alerts use a badge", () => {
    const profile = computeLayoutProfile(compactConfig({
      entities: {
        vacuum_error: "sensor.robot_error",
        water_shortage: "binary_sensor.robot_water_shortage",
      },
      sections: { order: ["alerts"] },
    }));

    expect(profile.rows).toBe(2);
  });

  it("adds stable space for configured and visible optional sections", () => {
    const config = compactConfig({
      sections: {
        order: [
          "activity",
          "controls",
          "alerts",
          "dock",
          "details",
          "maintenance",
          "map",
          "diagnostics",
        ],
      },
      entities: {
        last_start: "sensor.robot_last_start",
        map: "image.robot_map",
      },
      dock: {
        entities: { mop_drying: "binary_sensor.dock_drying" },
      },
      maintenance: {
        items: [{ entity: "sensor.robot_filter" }],
      },
      diagnostics: {
        display: "collapsed",
        items: [{ entity: "sensor.robot_connection" }],
      },
    });

    // Sections can be opened, so the grid has to follow the content.
    expect(computeLayoutProfile(config)).toEqual({
      rows: "auto",
      columns: 6,
      min_rows: 6,
      min_columns: 6,
    });
  });

  it("uses the selected view to exclude inapplicable optional sections", () => {
    const shared: Partial<VacuumCardConfig> = {
      sections: { order: ["dock", "details", "map"] },
      entities: {
        last_start: "sensor.robot_last_start",
        map: "image.robot_map",
      },
      dock: { entities: { mop_drying: "binary_sensor.dock_drying" } },
    };

    expect(computeLayoutProfile(compactConfig({ ...shared, view: "combined" })).min_rows).toBe(4);
    expect(computeLayoutProfile(compactConfig({ ...shared, view: "robot" })).min_rows).toBe(3);
    // Dock details are expanded by design in the dedicated dock view.
    expect(computeLayoutProfile(compactConfig({ ...shared, view: "dock" })).min_rows).toBe(3);
  });

  it("reserves room for the tanks of the dock once, independent of their number", () => {
    const rows = (entities: object, display: "expanded" | "collapsed") =>
      computeLayoutProfile(compactConfig({
        sections: { order: ["dock"] },
        dock: { display, entities },
      })).min_rows;
    const one = { clean_water_tank: "binary_sensor.clean" };
    const all = {
      ...one,
      dirty_water_tank: "binary_sensor.dirty",
      cleaning_solution: "binary_sensor.solution",
    };
    expect(rows(all, "expanded")).toBe(rows(one, "expanded"));
    expect(rows(all, "expanded")).toBeGreaterThan(rows(all, "collapsed"));
    expect(rows({ ...all, emptying_mode: "select.mode" }, "expanded"))
      .toBeGreaterThanOrEqual(rows(all, "expanded"));
  });

  it("accounts for explicitly expanded optional content", () => {
    const collapsed = computeLayoutProfile(compactConfig({
      sections: { order: ["maintenance"] },
      maintenance: {
        display: "collapsed",
        items: Array.from({ length: 4 }, (_, index) => ({
          entity: `sensor.maintenance_${index + 1}`,
        })),
      },
    }));
    const expanded = computeLayoutProfile(compactConfig({
      sections: { order: ["maintenance"] },
      maintenance: {
        display: "expanded",
        items: Array.from({ length: 4 }, (_, index) => ({
          entity: `sensor.maintenance_${index + 1}`,
        })),
      },
    }));

    expect(collapsed.min_rows).toBe(3);
    expect(expanded.min_rows).toBe(6);
  });

  it("gives comfortable and detailed layouts a readable minimum width", () => {
    const base = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
      density: "comfortable",
    });
    const withPrograms = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
      density: "comfortable",
      programs: { items: programs(3) },
    });
    const detailed = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
      density: "detailed",
    });

    expect(computeLayoutProfile(base)).toEqual({
      rows: "auto",
      columns: 12,
      min_rows: 3,
      min_columns: 9,
    });
    expect(computeLayoutProfile(withPrograms)).toEqual({
      rows: "auto",
      columns: 12,
      min_rows: 5,
      min_columns: 9,
    });
    expect(computeLayoutProfile(detailed).min_columns).toBe(12);
  });

  it("keeps a minimal automatic card narrow and widens it with rich content", () => {
    const minimal = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
      density: "auto",
      programs: { items: [] },
      sections: { order: ["controls", "alerts"] },
    });
    const rich = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
      density: "auto",
      entities: {
        area: "sensor.robot_area",
        duration: "sensor.robot_duration",
      },
      programs: { items: programs(2) },
    });

    expect(computeLayoutProfile(minimal).min_columns).toBe(6);
    expect(computeLayoutProfile(rich).min_columns).toBe(9);
  });

  it("fixes the height only for compact cards whose content cannot grow", () => {
    const regular = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
    });
    const withDock = compactConfig({
      sections: { order: ["controls", "dock"] },
      dock: { entities: { mop_drying: "binary_sensor.dock_drying" } },
    });
    const withConfigurationWarning = compactConfig({
      sections: { order: ["controls", "controls"] },
    });

    expect(computeLayoutProfile(regular).rows).toBe("auto");
    expect(computeLayoutProfile(withDock).rows).toBe("auto");
    expect(computeLayoutProfile(withConfigurationWarning).rows).toBe("auto");
    expect(computeLayoutProfile(compactConfig()).rows).toBe(2);
  });

  it("offers a single row only to compact cards without additional content", () => {
    const grid_options = { rows: 1 };
    expect(computeLayoutProfile(compactConfig()).min_rows).toBe(1);
    expect(usesSingleRow(compactConfig())).toBe(false);
    expect(usesSingleRow(compactConfig({ grid_options }))).toBe(true);
    expect(usesSingleRow(compactConfig({ grid_options: { rows: "auto" } }))).toBe(false);

    const tooMuch: Partial<VacuumCardConfig>[] = [
      { density: "auto" },
      { view: "dock" },
      { programs: { items: programs(1) } },
      { overview: { items: ["area"] }, entities: { area: "sensor.robot_area" } },
      { sections: { order: ["controls", "map"] }, entities: { map: "image.robot_map" } },
      {
        sections: { order: ["controls", "dock"] },
        dock: { entities: { mop_drying: "binary_sensor.dock_drying" } },
      },
    ];
    for (const overrides of tooMuch) {
      const config = compactConfig({ grid_options, ...overrides });
      expect(usesSingleRow(config), JSON.stringify(overrides)).toBe(false);
      expect(computeLayoutProfile(config).min_rows).toBeGreaterThanOrEqual(2);
    }
  });

  it("estimates the natural height of a minimal card instead of reserving six rows", () => {
    const minimal = normalizeConfig({
      type: "custom:vacuum-control-card",
      entity: "vacuum.test_robot",
    });

    expect(estimateCardHeight(minimal)).toBe(142);
    expect(computeLayoutProfile(minimal).min_rows).toBe(3);
  });

  it("increases the minimum rows monotonically as content grows", () => {
    const profiles = [0, 1, 3, 4, 7].map((count) =>
      computeLayoutProfile(compactConfig({ programs: { items: programs(count) } })),
    );

    for (let index = 1; index < profiles.length; index += 1) {
      expect(profiles[index]!.min_rows).toBeGreaterThanOrEqual(
        profiles[index - 1]!.min_rows,
      );
    }
  });
});
