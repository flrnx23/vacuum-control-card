import { css } from "lit";

/*
 * Design rules:
 * - Neutral surfaces come from the active Home Assistant theme. Color marks a
 *   state or the one main action, never mere decoration.
 * - Secondary sections are plain list rows; only controls are filled.
 * - Heights used by the compact presentation must match layout.ts.
 */
export const cardStyles = css`
  :host {
    display: block;
    block-size: 100%;
    container-type: inline-size;
    color: var(--vc-text);
    font-size: 0.875rem;
    line-height: 1.25rem;

    --vc-text: var(--primary-text-color, #141414);
    --vc-soft: var(--secondary-text-color, #5e5e5e);
    --vc-line: var(--divider-color, rgb(127 127 127 / 24%));
    /* The state color Home Assistant itself uses for an active vacuum. */
    --vc-accent: var(
      --vacuum-control-card-accent-color,
      var(--state-vacuum-active-color, var(--state-active-color, var(--primary-color, #009688)))
    );
    --vc-success: var(--vacuum-control-card-success-color, var(--success-color, #43a047));
    --vc-warning: var(--vacuum-control-card-warning-color, var(--warning-color, #ffa600));
    --vc-error: var(--vacuum-control-card-error-color, var(--error-color, #db4437));
    --vc-water: var(--vacuum-control-card-water-color, var(--info-color, #039be5));
    --vc-surface: var(
      --vacuum-control-card-surface-color,
      var(--ha-card-background, var(--card-background-color, #fff))
    );
    --vc-fill: var(
      --vacuum-control-card-control-background,
      color-mix(in srgb, var(--vc-text) 6%, transparent)
    );
    --vc-fill-hover: color-mix(in srgb, var(--vc-text) 11%, transparent);

    /* Readable on the surface in light and dark themes. */
    --vc-accent-ink: color-mix(in srgb, var(--vc-accent) 70%, var(--vc-text));
    --vc-warning-ink: color-mix(in srgb, var(--vc-warning) 65%, var(--vc-text));
    --vc-error-ink: color-mix(in srgb, var(--vc-error) 75%, var(--vc-text));
    --vc-success-ink: color-mix(in srgb, var(--vc-success) 70%, var(--vc-text));

    /* Backgrounds for white text. */
    --vc-solid: color-mix(in srgb, var(--vc-accent) 78%, #000);
    --vc-solid-error: color-mix(in srgb, var(--vc-error) 82%, #000);

    --vc-radius: var(
      --vacuum-control-card-border-radius,
      var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px))
    );
    /* Square themes keep square controls. */
    --vc-radius-inner: min(12px, var(--vc-radius));
    --vc-gap: var(--vacuum-control-card-spacing, 16px);
    --vc-medium: var(--ha-font-weight-medium, 500);
    --vc-speed: var(--vacuum-control-card-animation-speed, 2.4s);
  }

  /* Any accent color, even a light one, becomes dark enough for white text. */
  @supports (color: oklch(from red l c h)) {
    :host {
      --vc-solid: oklch(from var(--vc-accent) min(l, 0.52) c h);
      --vc-solid-error: oklch(from var(--vc-error) min(l, 0.52) c h);
    }
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  ha-card {
    display: block;
    /* Fill a fixed grid cell, but never clip content that needs more room. */
    min-block-size: 100%;
    overflow: hidden;
    border-radius: var(--vc-radius);
    background: var(--vc-surface);
  }

  .shell {
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--vc-gap);
    padding: 16px;
    /* Color of the robot symbol; follows the state below. */
    --vc-state: var(--vc-soft);
  }

  .shell[data-activity="cleaning"],
  .shell[data-activity="returning"],
  .shell[data-activity="paused"] {
    --vc-state: var(--vc-accent-ink);
  }

  .shell[data-activity="error"] {
    --vc-state: var(--vc-error-ink);
  }

  .shell[data-animation-intensity="subtle"] {
    --vc-speed: var(--vacuum-control-card-animation-speed, 2.8s);
  }

  .shell[data-animation-intensity="expressive"] {
    --vc-speed: var(--vacuum-control-card-animation-speed, 1.6s);
  }

  .main {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: var(--vc-gap);
  }

  h2,
  h3,
  p {
    margin: 0;
  }

  h3 {
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: var(--vc-medium);
  }

  ha-icon {
    flex: none;
    /* Keeps the inline icon inside centered at any text size. */
    display: flex;
    line-height: 0;
    inline-size: var(--mdc-icon-size);
    block-size: var(--mdc-icon-size);
    --mdc-icon-size: 22px;
  }

  /* ---------------------------------------------------------- Controls */

  button,
  select,
  input {
    font: inherit;
    color: inherit;
  }

  button {
    min-block-size: 44px;
    margin: 0;
    padding: 0 16px;
    border: 0;
    border-radius: var(--vc-radius-inner);
    background: var(--vc-fill);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    transition: background-color 180ms ease-in-out, opacity 180ms ease-in-out;
  }

  button:hover:not(:disabled):not([aria-disabled="true"]),
  select:hover:not(:disabled) {
    background-color: var(--vc-fill-hover);
  }

  button:focus-visible,
  select:focus-visible,
  input:focus-visible,
  summary:focus-visible,
  .notice:focus-visible,
  h2:focus-visible {
    outline: 2px solid color-mix(in srgb, var(--vc-accent) 60%, var(--vc-text));
    outline-offset: 2px;
  }

  button:disabled,
  button[aria-disabled="true"],
  select:disabled,
  input:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }

  .primary {
    color: #fff;
    background: var(--vc-solid);
    font-weight: var(--vc-medium);
  }

  .danger {
    color: #fff;
    background: var(--vc-solid-error);
    font-weight: var(--vc-medium);
  }

  .primary:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-solid) 88%, #000);
  }

  .danger:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-solid-error) 88%, #000);
  }

  progress {
    appearance: none;
    display: block;
    inline-size: 100%;
    block-size: 8px;
    border: 0;
    border-radius: 4px;
    overflow: hidden;
    color: var(--vc-accent);
    background: var(--vc-fill-hover);
  }

  progress::-webkit-progress-bar {
    background: transparent;
  }

  progress::-webkit-progress-value {
    border-radius: 4px;
    background: var(--vc-accent);
    transition: inline-size 400ms ease-out;
  }

  progress::-moz-progress-bar {
    border-radius: 4px;
    background: var(--vc-accent);
  }

  /* ------------------------------------------------------------ Header */

  .header {
    min-inline-size: 0;
    min-block-size: 44px;
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
  }

  .title-row {
    position: relative;
    min-inline-size: 0;
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .title-copy {
    min-inline-size: 0;
  }

  h2 {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-size: 1rem;
    line-height: 1.375rem;
    font-weight: var(--vc-medium);
  }

  .status-line {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    color: var(--vc-soft);
  }

  .robot-mark {
    flex: none;
    inline-size: 44px;
    block-size: 44px;
    min-block-size: 0;
    padding: 0;
    display: grid;
    place-items: center;
    border-radius: 50%;
    color: var(--vc-state);
    background: color-mix(in srgb, var(--vc-state) 16%, transparent);
  }

  .robot-mark[data-tone="active"] {
    --vc-state: var(--vc-accent-ink);
  }

  .robot-mark[data-tone="warning"] {
    --vc-state: var(--vc-warning-ink);
  }

  button.robot-mark:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-state) 26%, transparent);
  }

  /* The whole title opens the details of the robot, like a tile card. */
  button.robot-mark::after {
    content: "";
    position: absolute;
    inset: 0;
  }

  .robot-mark > * {
    grid-area: 1 / 1;
  }

  .robot-mark ha-icon:first-child {
    --mdc-icon-size: 26px;
  }

  .robot-mark .mark-badge {
    place-self: start end;
    margin: -5px -5px 0 0;
    padding: 1px;
    border-radius: 50%;
    color: var(--vc-warning-ink);
    background: var(--card-background-color, #fff);
    --mdc-icon-size: 18px;
  }

  .robot-mark .mark-badge[data-tone="critical"] {
    color: var(--vc-error-ink);
  }

  .mark-trail {
    display: none;
    place-self: end center;
    inline-size: 18px;
    block-size: 3px;
    margin-block-end: 4px;
    border-radius: 2px;
    background: currentColor;
    opacity: 0.5;
  }

  .header-trailing {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .battery {
    display: flex;
    align-items: center;
    gap: 4px;
    color: var(--vc-soft);
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  .battery-icon {
    --mdc-icon-size: 20px;
  }

  .battery[data-charging="true"] .battery-icon {
    color: var(--vc-success-ink);
  }

  .battery[data-low="true"] {
    color: var(--vc-error-ink);
  }

  /* ---------------------------------------------------------- Activity */

  .activity {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
  }

  .map-live {
    display: block;
    inline-size: 100%;
    min-block-size: 120px;
    padding: 0;
    overflow: hidden;
  }

  .map-image {
    display: block;
    inline-size: 100%;
    max-block-size: 320px;
    object-fit: contain;
    border-radius: var(--vc-radius-inner);
  }

  .map-content .map-image {
    max-block-size: 480px;
    margin-block: 4px 8px;
    background: var(--vc-fill);
  }

  .progress-row {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    gap: 12px;
  }

  .progress-value {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
  }

  .metrics {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0 8px;
  }

  .metrics-title {
    flex: 1;
    min-inline-size: min-content;
    display: flex;
    align-items: center;
    gap: 12px;
    font-weight: var(--vc-medium);
  }

  .metric-list {
    min-inline-size: 0;
    display: flex;
    gap: 8px;
  }

  .metric {
    min-inline-size: 64px;
    padding: 2px 8px;
    display: grid;
    align-content: center;
    justify-items: start;
    background: transparent;
  }

  /* Aligns the text, not the invisible button, with the card edge. */
  .activity[data-session-active="true"] .metrics {
    margin-inline-start: -8px;
  }

  .metrics-title + .metric-list .metric {
    justify-items: end;
  }

  .metrics-title + .metric-list .metric:last-child {
    margin-inline-end: -8px;
  }

  .metric-value {
    font-weight: var(--vc-medium);
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  .metric-label {
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  /* Values such as "86 %" keep their order in right-to-left languages. */
  .metric-value,
  .progress-value,
  .battery-value,
  .entity-value,
  .detail-text {
    unicode-bidi: plaintext;
  }

  /* ---------------------------------------------------- Robot controls */

  .section {
    min-inline-size: 0;
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 8px;
  }

  .controls {
    display: flex;
    gap: 8px;
  }

  .control-main {
    flex: 1 1 0;
    min-inline-size: 44px;
  }

  .controls button {
    min-block-size: 48px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  /*
   * The label needs no breakpoints: if it does not fit next to the symbol, it
   * wraps into a second line outside of the visible button.
   */
  .controls .primary {
    inline-size: 100%;
    block-size: 48px;
    align-content: flex-start;
    flex-wrap: wrap;
    overflow: hidden;
    font-size: 0.9375rem;
  }

  .controls .primary .control-icon {
    margin-block: 13px;
  }

  .controls .secondary {
    flex: none;
    min-inline-size: 48px;
    font-weight: var(--vc-medium);
  }

  .control-text {
    min-inline-size: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  /* Icon only, but still the accessible name of the button. */
  .secondary .control-text {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    clip-path: inset(50%);
  }

  /* ---------------------------------------------------------- Programs */

  .program-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  .program {
    min-inline-size: 0;
    min-block-size: 48px;
    padding: 6px 12px;
    display: flex;
    align-items: center;
    gap: 10px;
    text-align: start;
  }

  /* No hole next to the last one of an odd number. */
  .program:last-child:nth-child(odd) {
    grid-column: 1 / -1;
  }

  .program-icon {
    flex: none;
    color: color-mix(in srgb, var(--program-color, var(--vc-accent)) 70%, var(--vc-text));
  }

  .program-icon ha-icon {
    --mdc-icon-size: 20px;
  }

  .program-copy {
    min-inline-size: 0;
  }

  .program-name {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow: hidden;
    overflow-wrap: anywhere;
    font-weight: var(--vc-medium);
  }

  .program-description,
  .program-status {
    display: block;
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  /* -------------------------------------------------- Critical notices */

  .critical-alerts {
    display: grid;
    gap: 8px;
  }

  .alert-box {
    inline-size: 100%;
    min-block-size: 56px;
    padding: 12px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--vc-radius-inner);
    text-align: start;
    background: color-mix(in srgb, var(--vc-error) 12%, transparent);
  }

  button.alert-box:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: color-mix(in srgb, var(--vc-error) 18%, transparent);
  }

  .alert-icon {
    color: var(--vc-error-ink);
    --mdc-icon-size: 24px;
  }

  .alert-copy {
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .alert-title {
    display: block;
    font-size: 1rem;
    line-height: 1.375rem;
    font-weight: var(--vc-medium);
  }

  .alert-detail {
    display: block;
    color: color-mix(in srgb, var(--vc-soft) 70%, var(--vc-text));
  }

  /* --------------------------------------------------------- List rows */

  .rows {
    min-inline-size: 0;
    padding-block-start: 8px;
    border-block-start: 1px solid var(--vc-line);
  }

  .row {
    inline-size: calc(100% + 16px);
    min-block-size: 44px;
    margin-inline: -8px;
    padding: 4px 8px;
    display: flex;
    align-items: center;
    gap: 12px;
    border-radius: var(--vc-radius-inner);
    text-align: start;
    background: transparent;
  }

  summary.row {
    cursor: pointer;
    list-style: none;
    transition: background-color 180ms ease-in-out;
  }

  summary.row::-webkit-details-marker {
    display: none;
  }

  button.row:hover:not(:disabled):not([aria-disabled="true"]),
  summary.row:hover,
  button.entity-row:hover:not(:disabled):not([aria-disabled="true"]),
  button.metric:hover:not(:disabled):not([aria-disabled="true"]) {
    background-color: var(--vc-fill);
  }

  .row-icon {
    color: var(--vc-soft);
  }

  .row-icon[data-tone="active"] {
    color: var(--vc-accent-ink);
  }

  .entity-value[data-tone="warning"],
  .entity-value[data-tone="critical"] {
    color: var(--vc-text);
    font-weight: var(--vc-medium);
  }

  .row-icon[data-tone="warning"] {
    color: var(--vc-warning-ink);
  }

  .row-icon[data-tone="critical"] {
    color: var(--vc-error-ink);
  }

  .row-copy {
    flex: 1;
    min-inline-size: 0;
    overflow-wrap: anywhere;
    hyphens: auto;
  }

  .row-title {
    font-weight: var(--vc-medium);
  }

  .separator,
  .detail-text {
    color: var(--vc-soft);
  }

  .row-chevron {
    color: var(--vc-soft);
    --mdc-icon-size: 20px;
    transition: transform 180ms ease-in-out;
  }

  .row-chevron:dir(rtl) {
    transform: scaleX(-1);
  }

  details[open] > summary .row-chevron {
    transform: rotate(90deg);
  }

  .details-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding-block: 0 4px;
    padding-inline-start: 34px;
  }

  /* -------------------------------------------------------------- Dock */

  /* Robot and dock are two devices, so the dock gets an area of its own. */
  .dock-panel {
    margin-block: 8px;
    padding-inline: 12px;
    border-radius: var(--vc-radius-inner);
    background: var(--vc-fill);
  }

  .rows > .dock-panel:first-child {
    margin-block-start: 0;
  }

  .rows > .dock-panel:last-child {
    margin-block-end: 0;
  }

  /* The panel itself separates it from the content above. */
  .rows:has(> .dock-panel:first-child) {
    padding-block-start: 0;
    border-block-start: 0;
  }

  .dock-strip {
    inline-size: calc(100% + 24px);
    min-block-size: 60px;
    margin-inline: -12px;
    padding: 8px 12px;
  }

  .dock-strip .row-title,
  .dock-strip .detail-text {
    display: block;
  }

  .dock-mark {
    flex: none;
    inline-size: 36px;
    block-size: 36px;
    display: grid;
    place-items: center;
    border-radius: 50%;
    --mark: var(--vc-soft);
    background: color-mix(in srgb, var(--mark) 16%, transparent);
  }

  .dock-mark .row-icon {
    color: var(--mark);
    --mdc-icon-size: 20px;
  }

  .dock-mark[data-tone="ok"] {
    --mark: var(--vc-success-ink);
  }

  .dock-mark[data-tone="active"] {
    --mark: var(--vc-accent-ink);
  }

  .dock-mark[data-tone="warning"] {
    --mark: var(--vc-warning-ink);
  }

  .dock-mark[data-tone="critical"] {
    --mark: var(--vc-error-ink);
  }

  .dock-content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 4px;
    padding-block: 4px 8px;
  }

  .dock-tanks {
    container-type: inline-size;
  }

  .dock-tank-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .dock-tank-grid[data-count="2"] {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .dock-tank-grid[data-count="1"] {
    grid-template-columns: minmax(0, 1fr);
  }

  .dock-tank {
    min-inline-size: 0;
    padding: 12px 6px 10px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
  }

  .dock-tank-grid[data-count="1"] .dock-tank {
    padding: 8px 12px;
    flex-direction: row;
    text-align: start;
  }

  /* Too narrow for whole words side by side: one below the other. */
  @container (max-width: 17.5rem) {
    .dock-tank-grid[data-count] {
      grid-template-columns: minmax(0, 1fr);
      gap: 6px;
    }

    .shell .dock-tanks .dock-tank-grid .dock-tank {
      padding: 4px 10px;
      flex-direction: row;
      gap: 10px;
      text-align: start;
    }
  }

  /* On the panel, the tanks stand out like cards. */
  .dock-panel .dock-tank {
    background: var(--card-background-color, #fff);
  }

  .dock-panel .dock-tank:hover:not(:disabled) {
    background: color-mix(in srgb, var(--vc-text) 5%, var(--card-background-color, #fff));
  }

  .dock-tank[data-tone="warning"],
  .dock-panel .dock-tank[data-tone="warning"] {
    background: color-mix(in srgb, var(--vc-warning) 14%, var(--card-background-color, #fff));
  }

  .dock-tank-copy {
    min-inline-size: 0;
    max-inline-size: 100%;
  }

  .dock-tank-label,
  .dock-tank-value {
    display: block;
    overflow-wrap: anywhere;
    hyphens: auto;
  }

  .dock-tank-label {
    color: var(--vc-soft);
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .dock-tank[data-tone="warning"] .dock-tank-label {
    color: var(--vc-text);
  }

  .dock-tank-value {
    font-weight: var(--vc-medium);
    unicode-bidi: plaintext;
  }

  .row-label {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .row-label > :last-child {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  /* Symbols below the title of the panel stay on one line with its symbol. */
  .dock-content .row-label {
    padding-inline-start: 7px;
  }

  .entity-row,
  .setting-row {
    inline-size: 100%;
    min-block-size: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 0;
    text-align: start;
    background: transparent;
  }

  button.entity-row {
    inline-size: calc(100% + 16px);
    margin-inline: -8px;
    padding-inline: 8px;
  }

  .entity-row > :first-child,
  .setting-row > :first-child {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  .entity-value {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: 4px 10px;
    color: var(--vc-soft);
    text-align: end;
    overflow-wrap: break-word;
  }

  .maintenance-bar {
    inline-size: 64px;
    block-size: 6px;
    overflow: hidden;
    border-radius: 3px;
    background: var(--vc-fill-hover);
  }

  .maintenance-bar > span {
    display: block;
    block-size: 100%;
    inline-size: var(--remaining, 0%);
    border-radius: inherit;
    background: var(--bar-color, var(--vc-success));
  }

  .diagnostic-copy {
    display: grid;
    padding-block: 6px;
  }

  .diagnostic-copy .detail-text {
    font-size: 0.75rem;
    line-height: 1rem;
  }

  .select {
    position: relative;
    flex: 0 1 220px;
    min-inline-size: 40%;
  }

  /* The control gives way first, so that no word of the label is broken. */
  .setting-row > .row-label:first-child {
    flex: 0 0 auto;
    max-inline-size: 60%;
    hyphens: auto;
  }

  select {
    appearance: none;
    inline-size: 100%;
    min-block-size: 44px;
    padding-inline: 12px 36px;
    border: 0;
    border-radius: var(--vc-radius-inner);
    text-overflow: ellipsis;
    background-color: var(--vc-fill);
    cursor: pointer;
  }

  option {
    color: var(--vc-text);
    background: var(--card-background-color, #fff);
  }

  .select ha-icon {
    position: absolute;
    inset-block-start: 12px;
    inset-inline-end: 10px;
    color: var(--vc-soft);
    pointer-events: none;
    transform: rotate(90deg);
    --mdc-icon-size: 20px;
  }

  input[type="range"] {
    flex: 0 1 220px;
    appearance: none;
    min-inline-size: 40%;
    min-block-size: 44px;
    margin: 0;
    background: transparent;
    cursor: pointer;
    --track: linear-gradient(
      to right,
      var(--vc-solid) var(--value, 0%),
      var(--vc-fill-hover) var(--value, 0%)
    );
  }

  input[type="range"]:dir(rtl) {
    --track: linear-gradient(
      to left,
      var(--vc-solid) var(--value, 0%),
      var(--vc-fill-hover) var(--value, 0%)
    );
  }

  input[type="range"]::-webkit-slider-runnable-track {
    block-size: 8px;
    border-radius: 4px;
    background: var(--track);
  }

  input[type="range"]::-moz-range-track {
    block-size: 8px;
    border-radius: 4px;
    background: var(--track);
  }

  input[type="range"]::-webkit-slider-thumb {
    appearance: none;
    inline-size: 20px;
    block-size: 20px;
    margin-block-start: -6px;
    border: 3px solid var(--card-background-color, #fff);
    border-radius: 50%;
    background: var(--vc-solid);
    box-shadow: 0 0 0 1px var(--vc-line);
  }

  input[type="range"]::-moz-range-thumb {
    inline-size: 14px;
    block-size: 14px;
    border: 3px solid var(--card-background-color, #fff);
    border-radius: 50%;
    background: var(--vc-solid);
    box-shadow: 0 0 0 1px var(--vc-line);
  }

  .switch {
    flex: none;
    margin-inline-end: -8px;
    padding: 0 8px;
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--vc-soft);
    background: transparent;
  }

  .switch-track {
    inline-size: 44px;
    block-size: 24px;
    padding: 3px;
    border-radius: 12px;
    background: color-mix(in srgb, var(--vc-text) 45%, transparent);
    transition: background-color 180ms ease-in-out;
  }

  .switch-track::after {
    content: "";
    display: block;
    inline-size: 18px;
    block-size: 18px;
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 2px rgb(0 0 0 / 30%);
    transition: margin-inline-start 180ms ease-in-out;
  }

  .switch[aria-checked="true"] .switch-track {
    background: var(--vc-solid);
  }

  .switch[aria-checked="true"] .switch-track::after {
    margin-inline-start: 20px;
  }

  /* ----------------------------------------------- Feedback and dialog */

  .notice {
    min-block-size: 44px;
    display: flex;
    align-items: center;
    padding: 8px 12px;
    border-radius: var(--vc-radius-inner);
    background: color-mix(in srgb, var(--notice-color, var(--vc-accent)) 14%, transparent);
  }

  .notice[data-kind="error"] {
    --notice-color: var(--vc-error);
  }

  .notice[data-kind="warning"] {
    --notice-color: var(--vc-warning);
  }

  .dialog-backdrop {
    position: fixed;
    z-index: 999;
    inset: 0;
    display: grid;
    place-items: center;
    padding: 16px;
    background: rgb(0 0 0 / 50%);
  }

  .dialog {
    inline-size: min(440px, 100%);
    max-block-size: min(620px, calc(100dvh - 32px));
    overflow: auto;
    padding: 24px;
    border-radius: var(--ha-dialog-border-radius, 24px);
    color: var(--vc-text);
    /* Dialogs need a solid ground, even if the theme has translucent cards. */
    background: var(--card-background-color, #fff);
    box-shadow: 0 16px 48px rgb(0 0 0 / 32%);
  }

  .dialog h3 {
    font-size: 1.25rem;
    line-height: 1.75rem;
  }

  .dialog p {
    margin-block-start: 8px;
    color: var(--vc-soft);
  }

  .dialog-issues {
    margin: 16px 0 0;
    padding: 0;
    display: grid;
    gap: 8px;
    list-style: none;
  }

  .dialog-issues li {
    display: flex;
    gap: 10px;
    --issue-color: var(--vc-warning-ink);
  }

  .dialog-issues li[data-severity="block"] {
    --issue-color: var(--vc-error-ink);
  }

  .dialog-issues ha-icon {
    color: var(--issue-color);
    --mdc-icon-size: 20px;
  }

  .dialog-actions {
    margin-block-start: 24px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 8px;
  }

  .dialog-actions button {
    font-weight: var(--vc-medium);
  }

  /* ------------------------------------------------------------- Widths */

  @container (max-width: 300px) {
    .shell:not([data-density="compact"]) .program-grid {
      grid-template-columns: minmax(0, 1fr);
    }
  }

  @container (max-width: 359px) {
    .details-content,
    .dock-content .row-label {
      padding-inline-start: 0;
    }

    /* Labels above their control instead of words broken in the middle. */
    label.setting-row {
      flex-direction: column;
      align-items: stretch;
      gap: 4px;
      padding-block-end: 4px;
    }

    label.setting-row > .row-label:first-child {
      max-inline-size: none;
    }

    label.setting-row > :last-child {
      flex: none;
      inline-size: 100%;
    }
  }

  @container (max-width: 259px) {
    .row-label .row-icon,
    .switch > :first-child {
      display: none;
    }

    .setting-row {
      gap: 4px;
    }

    .setting-row > .row-label:first-child {
      max-inline-size: none;
      flex-shrink: 1;
    }

    .switch {
      padding-inline-start: 0;
    }

    .dock-panel .dock-tank {
      gap: 8px;
      padding-inline: 6px;
    }

    .dock-panel .dock-tank .dock-mark {
      inline-size: 28px;
      block-size: 28px;
    }

    /* The name and the state matter more than the battery. */
    .header-trailing:has(.compact-status-badge) .battery {
      display: none;
    }
  }

  @container (max-width: 419px) {
    .program-description {
      display: none;
    }
  }

  @container (min-width: 600px) {
    .shell:not([data-density="compact"]) .program-grid {
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
    }

    .shell:not([data-density="compact"]) .secondary {
      padding-inline: 16px;
    }

    .shell:not([data-density="compact"]) .secondary .control-text {
      position: static;
      inline-size: auto;
      block-size: auto;
      clip-path: none;
    }
  }

  @container (min-width: 760px) {
    .shell[data-columns="2"] {
      grid-template-columns: minmax(0, 1.6fr) minmax(240px, 1fr);
      align-items: start;
    }

    .shell[data-columns="2"] > :not(.main, .rows) {
      grid-column: 1 / -1;
    }

    .shell[data-columns="2"] > .rows {
      padding-block: 0;
      padding-inline-start: 16px;
      border-block-start: 0;
      border-inline-start: 1px solid var(--vc-line);
    }
  }

  /* ------------------------------------------------------------ Compact */

  .shell[data-density="compact"] {
    /*
     * Header, controls and every further content row including its gap match
     * Home Assistant's 64 px grid step (see layout.ts), so this gap is fixed.
     */
    --vc-gap: 6px;
    padding: 10px 12px;
  }

  .shell[data-density="compact"] .header {
    block-size: 44px;
    gap: 6px;
  }

  .shell[data-density="compact"] .title-row {
    block-size: 44px;
    gap: 10px;
  }

  .shell[data-density="compact"] .robot-mark {
    inline-size: 36px;
    block-size: 36px;
  }

  .shell[data-density="compact"] .robot-mark ha-icon:first-child {
    --mdc-icon-size: 22px;
  }

  .shell[data-density="compact"] .mark-trail {
    inline-size: 14px;
    block-size: 2px;
    margin-block-end: 3px;
  }

  .shell[data-density="compact"] h2 {
    -webkit-line-clamp: 1;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  .shell[data-density="compact"] .status-line {
    display: block;
    font-size: 0.75rem;
    line-height: 1rem;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .battery {
    gap: 2px;
    font-size: 0.75rem;
  }

  .shell[data-density="compact"] .battery-icon {
    --mdc-icon-size: 18px;
  }

  .compact-status-badge {
    min-inline-size: 32px;
    min-block-size: 32px;
    padding: 0 6px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    border-radius: 999px;
    --badge-color: var(--vc-warning-ink);
    color: var(--vc-text);
    background: color-mix(in srgb, var(--badge-color) 14%, transparent);
    font-size: 0.75rem;
    font-weight: var(--vc-medium);
  }

  .compact-status-badge ha-icon {
    --mdc-icon-size: 18px;
    color: var(--badge-color);
  }

  .compact-status-badge[data-severity="critical"] {
    --badge-color: var(--vc-error-ink);
  }

  .compact-status-badge[data-severity="info"] {
    --badge-color: var(--vc-accent-ink);
  }

  /* Full touch target with a smaller visible circle. */
  button.compact-status-badge {
    min-inline-size: 44px;
    min-block-size: 44px;
    margin-inline: -6px;
    padding: 6px;
    background-clip: content-box;
  }

  .shell[data-density="compact"] .activity {
    block-size: 58px;
    align-content: center;
    gap: 2px;
  }

  .shell[data-density="compact"] .progress-row {
    block-size: 12px;
    gap: 8px;
  }

  .shell[data-density="compact"] progress {
    block-size: 5px;
  }

  .shell[data-density="compact"] .progress-value {
    font-size: 0.75rem;
    line-height: 12px;
  }

  .shell[data-density="compact"] .metrics {
    margin-inline: -8px;
  }

  .shell[data-density="compact"] .metric-list {
    flex: 1;
    gap: 0;
  }

  .shell[data-density="compact"] .metric {
    flex: 1 1 0;
    min-inline-size: 0;
    block-size: 44px;
    padding: 0 8px;
  }

  .shell[data-density="compact"] .metric > * {
    max-inline-size: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .metric-value {
    line-height: 1.125rem;
  }

  .shell[data-density="compact"] .metric-label {
    line-height: 0.9375rem;
  }

  .shell[data-density="compact"] .controls {
    gap: 6px;
  }

  .shell[data-density="compact"] .controls button {
    min-inline-size: 44px;
    block-size: 44px;
    min-block-size: 44px;
  }

  .shell[data-density="compact"] .controls .primary {
    font-size: 0.875rem;
  }

  .shell[data-density="compact"] .controls .primary .control-icon {
    margin-block: 11px;
  }

  .shell[data-density="compact"] .section-heading,
  .shell[data-density="compact"] .program-description,
  .shell[data-density="compact"] .program-status {
    display: none;
  }

  .shell[data-density="compact"] .program-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }

  .shell[data-density="compact"] .program {
    grid-column: auto;
    block-size: 58px;
    padding: 4px 3px;
    flex-direction: column;
    justify-content: center;
    gap: 2px;
    text-align: center;
  }

  .shell[data-density="compact"] .program-icon ha-icon {
    --mdc-icon-size: 18px;
  }

  .shell[data-density="compact"] .program-name {
    font-size: 0.75rem;
    line-height: 0.875rem;
    /* Room for descenders below the tight last line. */
    margin-block-end: -1px;
    padding-block-end: 1px;
  }

  /* Temporary feedback floats, so the card keeps its height. */
  .shell[data-density="compact"] .feedback {
    position: absolute;
    z-index: 2;
    inset-inline: 6px;
    inset-block-start: 6px;
    font-size: 0.8125rem;
    line-height: 1.0625rem;
    background: color-mix(
      in srgb,
      var(--notice-color, var(--vc-accent)) 16%,
      var(--card-background-color, #fff)
    );
    box-shadow: 0 2px 8px rgb(0 0 0 / 18%);
  }

  .shell[data-density="compact"] .details-content {
    padding-inline-start: 0;
  }

  .shell[data-density="compact"] .dock-panel {
    padding-inline: 8px;
  }

  .shell[data-density="compact"] .dock-strip {
    inline-size: calc(100% + 16px);
    min-block-size: 52px;
    margin-inline: -8px;
    padding: 4px 8px;
  }

  .shell[data-density="compact"] .dock-tank-grid {
    gap: 6px;
  }

  .shell[data-density="compact"] .dock-strip .detail-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .shell[data-density="compact"] .dock-tank {
    padding: 8px 4px;
    gap: 4px;
  }

  /* A card that the user resized to one grid row, like a native tile. */
  .shell[data-single-row="true"] {
    padding-block: 5px;
    padding-inline: 10px 5px;
  }

  .shell[data-single-row="true"] .controls .primary {
    inline-size: 44px;
    color: var(--vc-text);
    background-color: var(--vc-fill);
  }

  .shell[data-single-row="true"] .controls .primary:hover:not(:disabled) {
    background-color: var(--vc-fill-hover);
  }

  .shell[data-single-row="true"][data-activity="error"] .status-line {
    color: var(--vc-error-ink);
  }

  .shell[data-single-row="true"] .edge-progress {
    position: absolute;
    inset-inline: 0;
    inset-block-end: 0;
    block-size: 3px;
    border-radius: 0;
  }

  .shell[data-single-row="true"] .feedback {
    inset: 5px;
    min-block-size: 0;
  }

  /* ---------------------------------------- "Dynamic and colorful" look */

  /*
   * The expressive option uses the brand color of the theme and tinted, layered
   * surfaces. Sizes and content are identical to the adaptive look.
   */
  ha-card[data-appearance="accent"] {
    --vc-accent: var(
      --vacuum-control-card-accent-color,
      var(--primary-color, #009ac7)
    );
    --vc-fill: var(
      --vacuum-control-card-control-background,
      color-mix(in srgb, var(--vc-accent) 10%, transparent)
    );
    --vc-fill-hover: color-mix(in srgb, var(--vc-accent) 18%, transparent);
    --vc-line: color-mix(in srgb, var(--vc-accent) 22%, transparent);
    --vc-accent-ink: color-mix(in srgb, var(--vc-accent) 70%, var(--vc-text));
    --vc-solid: color-mix(in srgb, var(--vc-accent) 78%, #000);
    border-color: var(--vc-line);
    background:
      linear-gradient(
        165deg,
        color-mix(in srgb, var(--vc-accent) 16%, transparent),
        color-mix(in srgb, var(--vc-accent) 3%, transparent) 60%
      ),
      var(--vc-surface);
  }

  @supports (color: oklch(from red l c h)) {
    ha-card[data-appearance="accent"] {
      --vc-solid: oklch(from var(--vc-accent) min(l, 0.52) c h);
    }
  }

  .shell[data-appearance="accent"]:not([data-activity="error"], [data-activity="unavailable"], [data-activity="offline"]) {
    --vc-state: var(--vc-accent-ink);
  }

  .shell[data-appearance="accent"] .row-icon[data-tone="neutral"],
  .shell[data-appearance="accent"] .metrics-title .row-icon {
    color: var(--vc-accent-ink);
  }

  .shell[data-appearance="accent"][data-activity="cleaning"] .robot-mark,
  .shell[data-appearance="accent"][data-activity="returning"] .robot-mark {
    color: #fff;
    background: var(--vc-solid);
  }

  /* ---------------------------------------------------------- Animation */

  .robot-mark[data-active="true"] ha-icon:first-child {
    animation: vc-drive var(--vc-speed) ease-in-out infinite;
  }

  .shell[data-activity="cleaning"] .robot-mark[data-active="true"] .mark-trail {
    display: block;
    animation: vc-trail var(--vc-speed) ease-in-out infinite;
  }

  .robot-mark[data-task="mop"] .mark-trail,
  .robot-mark[data-task="combo"] .mark-trail {
    background: var(--vc-water);
    opacity: 0.9;
  }

  .robot-mark[data-active="true"][data-task="mop"] ha-icon:first-child {
    animation-name: vc-mop;
  }

  .shell[data-activity="returning"] .robot-mark[data-active="true"] ha-icon:first-child {
    animation-name: vc-return;
  }

  .shell .robot-mark[data-kind="dock"][data-active="true"] ha-icon:first-child,
  .dock-mark .row-icon[data-active="true"] {
    animation: vc-spin calc(var(--vc-speed) * 2) linear infinite;
  }

  .battery[data-animated="true"] .battery-icon {
    animation: vc-charge calc(var(--vc-speed) * 1.2) ease-in-out infinite;
  }

  .shell[data-animation-intensity="expressive"][data-activity="cleaning"] .robot-mark[data-active="true"] {
    animation: vc-ring var(--vc-speed) ease-out infinite;
  }

  @keyframes vc-drive {
    0%, 100% { transform: translateX(-2px) rotate(-8deg); }
    50% { transform: translateX(2px) rotate(8deg); }
  }

  @keyframes vc-mop {
    0%, 100% { transform: translateX(-3px); }
    50% { transform: translateX(3px); }
  }

  @keyframes vc-return {
    0% { transform: translateX(-5px); opacity: 0.4; }
    40%, 70% { transform: translateX(0); opacity: 1; }
    100% { transform: translateX(5px); opacity: 0.4; }
  }

  @keyframes vc-trail {
    0%, 100% { transform: scaleX(0.5); }
    50% { transform: scaleX(1); }
  }

  @keyframes vc-spin {
    to { transform: rotate(360deg); }
  }

  @keyframes vc-charge {
    50% { opacity: 0.55; }
  }

  @keyframes vc-ring {
    from { box-shadow: 0 0 0 0 color-mix(in srgb, var(--vc-accent) 45%, transparent); }
    to { box-shadow: 0 0 0 9px transparent; }
  }

  @media (prefers-reduced-motion: reduce) {
    .shell:not([data-reduced-motion="ignore"]) *,
    .shell:not([data-reduced-motion="ignore"]) *::before,
    .shell:not([data-reduced-motion="ignore"]) *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.001ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.001ms !important;
    }
  }
`;
