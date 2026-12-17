import type { NormalizedVacuumCardConfig, OverviewItem } from "./types";

export interface LayoutProfile {
  rows: number | "auto";
  columns: number;
  min_rows: number;
  min_columns: number;
}

const ROBOT_VIEW_SECTIONS = new Set([
  "activity",
  "controls",
  "programs",
  "alerts",
  "details",
  "maintenance",
  "map",
  "diagnostics",
]);
const DOCK_VIEW_SECTIONS = new Set([
  "alerts",
  "dock",
  "maintenance",
  "diagnostics",
]);

function hasVisibleSection(
  config: NormalizedVacuumCardConfig,
  section: string,
): boolean {
  if (!config.sections.order.includes(section)) return false;
  if (config.view === "robot") return ROBOT_VIEW_SECTIONS.has(section);
  if (config.view === "dock") return DOCK_VIEW_SECTIONS.has(section);
  return true;
}

function configuredOverviewItems(
  config: NormalizedVacuumCardConfig,
): Exclude<OverviewItem, "battery">[] {
  if (!hasVisibleSection(config, "activity")) return [];
  return config.overview.items.filter(
    (item): item is Exclude<OverviewItem, "battery"> =>
      item !== "battery" && Boolean(config.entities[item]),
  );
}

function visibleProgramCount(config: NormalizedVacuumCardConfig): number {
  if (!hasVisibleSection(config, "programs")) return 0;
  return config.programs.items.filter((program) => !program.hidden).length;
}

function hasVisibleControls(config: NormalizedVacuumCardConfig): boolean {
  return hasVisibleSection(config, "controls") && [
    config.controls.start_pause,
    config.controls.stop,
    config.controls.return_home,
    config.controls.locate,
  ].some((setting) => setting !== false);
}

interface OptionalSection {
  /** Height in px without any interaction. */
  height: number;
  expanded: boolean;
}

/** Sections whose height depends on user interaction or on live state. */
function optionalSections(config: NormalizedVacuumCardConfig): OptionalSection[] {
  const sections: OptionalSection[] = [];
  const add = (count: number, expanded: boolean) => {
    if (count === 0) return;
    sections.push({ height: OPTIONAL_SUMMARY + (expanded ? count * OPTIONAL_ITEM : 0), expanded });
  };

  if (
    hasVisibleSection(config, "dock") &&
    (config.dock.display !== "hidden" || config.view === "dock")
  ) {
    const { clean_water_tank, dirty_water_tank, cleaning_solution, ...other } = config.dock.entities;
    const tanks = [clean_water_tank, dirty_water_tank, cleaning_solution].some(Boolean);
    // The remaining drying time is part of the drying row.
    const rows = [other.error, other.mop_drying, other.emptying_mode, other.child_lock]
      .filter(Boolean).length;
    if (tanks || Object.values(other).some(Boolean)) {
      const expanded = config.dock.display === "expanded" || config.view === "dock";
      sections.push({
        height: (config.view === "dock" ? 0 : DOCK_SUMMARY) +
          (expanded ? (tanks ? DOCK_TANKS : 0) + rows * OPTIONAL_ITEM : 0),
        expanded,
      });
    }
  }
  if (hasVisibleSection(config, "details")) {
    add(
      [
        config.entities.last_start,
        config.entities.last_end,
        config.entities.vacuum_mode,
        config.entities.mop_mode,
        config.entities.mop_intensity,
        config.entities.volume,
      ].filter(Boolean).length,
      config.density === "detailed",
    );
  }
  if (hasVisibleSection(config, "maintenance") && config.maintenance.display !== "hidden") {
    const items = config.view === "dock"
      ? config.maintenance.items.filter((item) => item.kind?.startsWith("dock"))
      : config.maintenance.items;
    add(items.length, config.maintenance.display === "expanded");
  }
  if (hasVisibleSection(config, "map")) {
    add(config.entities.map ? 1 : 0, false);
  }
  if (hasVisibleSection(config, "diagnostics") && config.diagnostics.display !== "hidden") {
    add(config.diagnostics.items.length, config.diagnostics.display === "expanded");
  }
  return sections;
}

// Home Assistant's Sections grid: 56 px rows with an 8 px gap.
const GRID_ROW = 64;
const GRID_GAP = 8;

// Heights in px as defined in styles.ts. In the compact presentation every
// content row including its gap is exactly one grid row high.
const COMPACT = {
  frame: 22, header: 44, gap: 6, controls: 44, progress: 58, metrics: 58, progressAndMetrics: 58,
  programRow: 58, programsPerRow: 3, programGap: 6, programHeading: 0,
};
const REGULAR = {
  frame: 34, header: 44, gap: 16, controls: 48, progress: 24, metrics: 44, progressAndMetrics: 80,
  programRow: 48, programsPerRow: 2, programGap: 8, programHeading: 28,
};
// Optional sections are plain list rows below one shared divider.
const ROWS_DIVIDER = 9;
const OPTIONAL_SUMMARY = 44;
const OPTIONAL_ITEM = 48;
// The dock has an area of its own with the tanks side by side.
const DOCK_SUMMARY = 68;
const DOCK_TANKS = 112;

/**
 * Whether a compact card can shrink to a single grid row: status, one main
 * action and progress fit there, additional content does not.
 */
export function supportsSingleRow(config: NormalizedVacuumCardConfig): boolean {
  return config.density === "compact" &&
    config.view !== "dock" &&
    visibleProgramCount(config) === 0 &&
    configuredOverviewItems(config).every((item) => item === "progress") &&
    optionalSections(config).length === 0 &&
    config.configurationWarnings.length === 0;
}

/** True when the user resized a suitable compact card to one grid row. */
export function usesSingleRow(config: NormalizedVacuumCardConfig): boolean {
  return config.grid_options?.rows === 1 && supportsSingleRow(config);
}

/**
 * Estimates the natural card height in px from the configuration alone. Live
 * entity states deliberately cannot change the result.
 */
export function estimateCardHeight(config: NormalizedVacuumCardConfig): number {
  const size = config.density === "compact" ? COMPACT : REGULAR;
  const blocks: number[] = [size.header];

  const overview = configuredOverviewItems(config);
  if (overview.length > 0) {
    const progress = overview.includes("progress");
    blocks.push(
      !progress
        ? size.metrics
        : overview.length === 1
          ? size.progress
          : size.progressAndMetrics,
    );
  }
  if (hasVisibleControls(config)) blocks.push(size.controls);
  const programRows = Math.ceil(visibleProgramCount(config) / size.programsPerRow);
  if (programRows > 0) {
    blocks.push(
      size.programHeading + programRows * size.programRow + (programRows - 1) * size.programGap,
    );
  }
  const sections = optionalSections(config);
  if (sections.length > 0) {
    blocks.push(sections.reduce(
      (sum, section) => sum + section.height,
      ROWS_DIVIDER,
    ));
  }

  return size.frame +
    blocks.reduce((sum, block) => sum + block, 0) +
    (blocks.length - 1) * size.gap;
}

/**
 * Computes the Home Assistant grid options from the configuration alone.
 *
 * A numeric row count gives the card a fixed height, so content that appears
 * later (notices, opened sections) would overlap the cards below. Only compact
 * cards without such content are fixed, which keeps them aligned with
 * neighbouring tiles. Every other card lets the grid follow its content.
 */
export function computeLayoutProfile(
  config: NormalizedVacuumCardConfig,
): LayoutProfile {
  const compact = config.density === "compact";
  const sections = optionalSections(config);
  const minRows = Math.max(
    2,
    Math.ceil((estimateCardHeight(config) + GRID_GAP) / GRID_ROW),
  );
  const fixedHeight = compact &&
    sections.length === 0 &&
    config.configurationWarnings.length === 0;
  const hasExpandedSection = sections.some((section) => section.expanded);
  const minColumns = compact
    ? 6
    : config.density === "detailed"
      ? 12
      : config.density === "comfortable" ||
          visibleProgramCount(config) >= 2 ||
          configuredOverviewItems(config).length >= 2 ||
          sections.length >= 2 ||
          hasExpandedSection
        ? 9
        : 6;

  return {
    rows: fixedHeight ? minRows : "auto",
    columns: compact ? 6 : 12,
    // The user may shrink a simple compact card to one row (see usesSingleRow).
    min_rows: supportsSingleRow(config) ? 1 : minRows,
    min_columns: minColumns,
  };
}
