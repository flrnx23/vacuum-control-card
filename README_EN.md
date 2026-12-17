# Vacuum Control Card

[![Release](https://img.shields.io/github/v/release/flrnx23/vacuum-control-card?style=flat-square)](https://github.com/flrnx23/vacuum-control-card/releases)
[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5?style=flat-square)](https://hacs.xyz)
[![License](https://img.shields.io/github/license/flrnx23/vacuum-control-card?style=flat-square)](./LICENSE)

[Deutsch](./README.md) | [**English**](./README_EN.md)

**Your robot vacuum and its dock at a glance – in the look of your Home Assistant theme.**

| Robot and dock | Dock only |
| :---: | :---: |
| ![Card with robot, programs and dock](docs/images/en/vacuum-control-card-comfortable.png) | ![Dedicated card for the cleaning dock](docs/images/en/vacuum-control-card-station.png) |
| **Compact** | **Compact with programs** |
| ![Compact card](docs/images/en/vacuum-control-card-compact.png) | ![Compact card while cleaning](docs/images/en/vacuum-control-card-compact-programs.png) |

This dashboard card for [Home Assistant](https://www.home-assistant.io/) brings together everything about your vacuum and mop robot: what it is doing, what it needs next, and the buttons that make sense right now. It works with every brand and only shows what your device actually provides.

## ✨ Features

- 🤖 **For every robot** with a `vacuum` entity, whatever the brand
- 🛡️ **Programs ask first** – nothing starts by accident
- 💧 **The dock in view** – tanks, mop drying and settings
- 🔧 **Plain words instead of codes** – “Main brush jammed”, “Filter: 12 operating hours left”
- 📍 **Map of your home** – appears by itself while cleaning
- 📐 **Fits anywhere** – from a single grid row to a wide card
- 🌓 **Light, dark or colorful** – follows your theme
- 🎨 **Visual editor** – in English and German, with a live preview

## Contents

- [Requirements](#-requirements)
- [Installation](#-installation)
- [Getting started](#-getting-started)
- [Views, sections and size](#-views-sections-and-size)
- [Cleaning programs](#-cleaning-programs)
- [Dock](#-dock)
- [Notices and maintenance](#-notices-and-maintenance)
- [Map](#-map)
- [Appearance](#-appearance)
- [All options](#-all-options)
- [FAQ](#-faq)

## 📋 Requirements

- Home Assistant **2026.6** or newer
- an integration that provides your robot as a `vacuum` entity

Everything else is optional. Progress, tanks, mop mode, map and maintenance appear as soon as you select the matching entities of your integration.

## 📦 Installation

### With HACS

[![Open this repository in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=flrnx23&repository=vacuum-control-card&category=plugin)

The button opens the repository directly in your HACS. Or by hand:

1. Open HACS → **⋮** → **Custom repositories**
2. Add `https://github.com/flrnx23/vacuum-control-card` with the type **Dashboard**
3. Search for **Vacuum Control Card** and download it
4. Reload the browser

### Without HACS

1. Download [`vacuum-control-card.js`](./dist/vacuum-control-card.js) and copy it to `/config/www/`.
2. Under **Settings → Dashboards → ⋮ → Resources**, add a resource:
   - URL: `/local/vacuum-control-card.js?v=1.0.0`
   - Type: **JavaScript module**
3. Reload the browser.

After every update, increase the number behind `?v=`. Otherwise the browser may keep using the old file.

## 🚀 Getting started

1. Open your dashboard and **edit** it.
2. Choose **Add card** → **Vacuum Control Card**.
3. Pick your robot in the **Basics** block – your first card is ready.
4. Add more values under **Entities**, for example progress, area and robot error. The card finds the battery sensor of the same device by itself.
5. Decide under **Content** what is visible. Area and duration are turned on there under **Quick information**.

![Visual editor with collapsible blocks and preview](docs/images/en/vacuum-control-card-editor.png)

The editor only shows blocks that match your selection:

| Block | What you set there |
| --- | --- |
| **Basics** | robot, name, view, density and design |
| **Content** | visible sections and quick information |
| **Programs** | add, name and remove your own cleaning programs |
| **Dock** | entities and display of the dock |
| **Notices** | how prominently each source is shown |
| **Maintenance** | limits for each item, with the current reading next to them |
| **Entities** | sensors and settings of your robot |

Maintenance items and diagnostic values are added once through **Show code editor**, see [Notices and maintenance](#-notices-and-maintenance).

Prefer YAML right away? This is enough:

```yaml
type: custom:vacuum-control-card
entity: vacuum.my_robot
```

Complete templates: [generic](./examples/generic-vacuum.yaml) and [Roborock](./examples/roborock.yaml) (with German comments and names).

## 📐 Views, sections and size

### View

| View | YAML | Shows |
| --- | --- | --- |
| **Robot and dock** | `combined` | the robot with controls and programs, and the dock below (default) |
| **Robot only** | `robot` | everything except the dock |
| **Dock only** | `dock` | tanks, drying, settings and maintenance of the dock |

### Sections

Turn every section on or off under **Content**:

| Section | YAML | Content | Visible from the start |
| --- | --- | --- | :---: |
| **Activity** | `activity` | progress, area and duration of the current or last cleaning | ✅ |
| **Controls** | `controls` | start, pause, stop, return to dock, locate | ✅ |
| **Programs** | `programs` | your cleaning programs | ✅ |
| **Notices** | `alerts` | problems, tanks and due maintenance | ✅ |
| **Dock** | `dock` | state and settings of the dock | ✅ ¹ |
| **Robot settings** | `details` | vacuum and mop mode, mop intensity, volume, last cleaning | – |
| **Maintenance list** | `maintenance` | remaining life of all maintenance items | – ² |
| **Map** | `map` | map of your home | – |
| **Technical diagnostics** | `diagnostics` | raw values of individual entities | – ² |

¹ In the **Compact** density, turn the dock on yourself if you need it.<br>
² In the **Dock only** view, these sections are turned on. Diagnostics also need `diagnostics.display`.

The controls only offer what has an effect right now: “Stop” is there only while the robot is out, the button for returning to the dock only while the robot is not already there.

### Density and size

| Density | YAML | Suited for |
| --- | --- | --- |
| **Automatic** | `auto` | most dashboards (default) |
| **Compact** | `compact` | overviews with many small cards |
| **Comfortable** | `comfortable` | like Automatic, but always keeps a larger minimum width in the grid |
| **Detailed** | `detailed` | wide cards; the robot settings are open from the start |

The height follows the content, so no empty space is left. **Compact** without expandable sections covers fixed grid rows. Without programs, area and duration, the compact card can even be resized to a single row in the **Layout** tab.

If the card is at least 760 px wide, controls and details sit side by side:

![Wide card with two columns](docs/images/en/vacuum-control-card-wide.png)

## 🧹 Cleaning programs

Programs are buttons for your own routines, such as “Vacuum kitchen” or “Mop everything”. Many integrations provide them as `button` entities. Add them in the **Programs** block, give them a name and choose the cleaning type, which determines the icon.

The card asks before every start. This cannot be turned off, on purpose.

<img src="docs/images/en/vacuum-control-card-confirm.png" alt="Confirmation before a program starts" width="480">

While the robot is out, has a problem or cannot be reached, the card hides the programs. Only in the **Compact** density do they stay, so that the card keeps its height.

YAML can do even more, for example start a script or check something first:

```yaml
programs:
  items:
    - entity: button.my_robot_clean_everywhere
      name: Clean everything
      description: Vacuum and mop all rooms
      kind: combo
      requires:
        - condition: mop_attached
          expected: true
          severity: warn
          message: The mop is not attached.
        - condition: water_shortage
          expected: false
          severity: block
          message: Please refill the water first.
    - name: Kitchen after dinner
      icon: mdi:silverware-fork-knife
      kind: vacuum
      action:
        action: perform-action
        perform_action: script.turn_on
        target:
          entity_id: script.kitchen_after_dinner
```

`warn` shows the text in the confirmation, `block` prevents the start. The checks use entities that you have listed under `entities`.

## 💧 Dock

- **Robot and dock:** The dock has its own area with a summary such as “Ready · Tanks OK” or “Mop drying · 1 hour left”. A tap opens tanks, drying and settings. With the display set to **Expanded**, it always stays open.
- **Dock only:** The tanks are shown as tiles at the top. This gives the dock its own card next to the robot's card if you like.

### What does “on” mean for a tank?

Integrations use “on” differently: sometimes it means “problem”, sometimes “tank installed”. The card therefore first shows exactly what Home Assistant reports. In the **Dock** block, you can define the meaning:

| Choice in the editor | YAML `on_is` | “on” becomes | “off” becomes |
| --- | --- | --- | --- |
| **As reported by Home Assistant** | `unknown` | text from Home Assistant | text from Home Assistant |
| **OK** | `ok` | ✅ OK | ⚠️ Check |
| **Warning** | `warning` | ⚠️ Check | ✅ OK |
| **Present / installed** | `installed` | ✅ Installed | ⚠️ Missing |
| **Missing** | `missing` | ⚠️ Missing | ✅ Installed |
| **Active** | `active` | On | Off |

Once the meaning is set, the card also shows a notice of its own when a tank needs attention.

## 🔔 Notices and maintenance

<img src="docs/images/en/vacuum-control-card-alerts.png" alt="Card with a problem, a tank notice and due maintenance" width="480">

The card reports problems of the robot and dock, water shortage, tanks and due maintenance. Choose the level of every source in the **Notices** block:

- **Critical** is highlighted directly below the name. For due maintenance, the maintenance row changes color instead.
- **Warning** and **Information** appear as a calm row.
- In the **Compact** density, an icon at the top right shows the most important notice, so that the card keeps its height.

### Set up maintenance items

Every item is a sensor with a remaining amount, for example in hours or percent. Add it through **Show code editor**:

```yaml
maintenance:
  items:
    - entity: sensor.my_robot_filter_remaining
      name: Filter
      warning_below: 15
      critical_below: 3
    - entity: sensor.my_robot_dock_brush_remaining
      name: Dock brush
      kind: dock_brush
```

- Times are **operating hours**: they only count while the device is working. `15` therefore means 15 hours of cleaning, no matter whether your sensor shows seconds, hours or days. Other units such as percent apply unchanged.
- Without a value, 20 and 5 apply.
- The notice appears as soon as the remaining amount reaches the limit or falls below it. Afterwards, you can adjust everything in the **Maintenance** block, where the current reading is shown right next to the limit.
- If `kind` starts with `dock`, the item belongs to the dock. The **Dock only** view shows only these items.

For orientation, these are the [intervals of Roborock](https://github.com/Python-roborock/python-roborock/blob/main/roborock/const.py) that the Home Assistant integration uses:

| Part | Interval | Sensible first limit |
| --- | --- | --- |
| Main brush | 300 operating hours | 20 |
| Side brush | 200 operating hours | 20 |
| Filter | 150 operating hours | 15 |
| Sensors | 30 operating hours | 5 |

If your sensor does count real calendar days, switch to **Unit of the sensor** in the **Maintenance** block (`time_unit: sensor`).

**Due maintenance** and **Maintenance list** are two separate checkboxes under **Content**: the notice only appears when needed, the list always shows every item.

## 📍 Map

Under **Entities**, select the map of your robot (`image` or `camera`), and turn on the **Map** section under **Content**. The map automatically appears at the top while cleaning and turns back into an expandable row afterwards. In the **Compact** density, it always stays expandable.

The card shows the picture of your integration. Tapping rooms on the picture is not possible; use programs for that.

## 🎨 Appearance

| Match dashboard/theme | In a dark theme | Dynamic and colorful |
| :---: | :---: | :---: |
| <img src="docs/images/en/vacuum-control-card-comfortable.png" alt="Matching the theme" width="260"> | <img src="docs/images/en/vacuum-control-card-dark.png" alt="Dark theme" width="260"> | <img src="docs/images/en/vacuum-control-card-accent.png" alt="Colorful variant" width="260"> |

**Match dashboard/theme** (`adaptive`) stays neutral and uses color only for states and the main action. **Dynamic and colorful** (`accent`) uses the primary color of your theme. The card follows dark mode automatically, as well as the system setting for reduced motion.

<details>
<summary><b>Your own colors through the theme</b></summary>

You can set these variables in your theme. Without them, the values of Home Assistant apply.

```yaml
My theme:
  vacuum-control-card-accent-color: "#00796b"
  vacuum-control-card-border-radius: 20px
```

| Variable | Effect |
| --- | --- |
| `vacuum-control-card-accent-color` | main action and active states |
| `vacuum-control-card-success-color` | “OK” state |
| `vacuum-control-card-warning-color` | warnings |
| `vacuum-control-card-error-color` | problems |
| `vacuum-control-card-water-color` | trail below the robot icon while mopping |
| `vacuum-control-card-surface-color` | background of the card |
| `vacuum-control-card-control-background` | background of buttons and tiles |
| `vacuum-control-card-border-radius` | corner radius |
| `vacuum-control-card-spacing` | space between the sections |
| `vacuum-control-card-animation-speed` | duration of the animation, e.g. `3s` |

</details>

## 🧩 All options

Only `type` and `entity` are required. Most things can be set in the visual editor; this is everything that is possible in YAML.

<details>
<summary><b>Basic settings</b></summary>

| Option | Default | Description |
| --- | --- | --- |
| `type` | **Required** | `custom:vacuum-control-card` |
| `entity` | **Required** | `vacuum` entity of the robot |
| `name` | name of the entity | heading of the card |
| `icon` | automatic | icon in the header, e.g. `mdi:robot-vacuum` |
| `view` | `combined` | `combined`, `robot` or `dock` |
| `density` | `auto` | `auto`, `compact`, `comfortable` or `detailed` |
| `appearance` | `adaptive` | `adaptive` or `accent` |
| `overview.items` | `[battery, progress]` ¹ | quick information: `battery`, `progress`, `area`, `duration` |
| `sections.order` | depends on the view | visible [sections](#sections) in the order you want |

¹ Compact: only `battery`.

</details>

<details>
<summary><b><code>entities</code></b> – values and settings of the robot</summary>

| Option | Type | Description |
| --- | --- | --- |
| `status` | `sensor` | detailed status if the `vacuum` entity says too little |
| `battery` | `sensor` | battery in percent; found automatically on the same device |
| `charging` | `binary_sensor` | is charging |
| `cleaning` | `binary_sensor` | is cleaning |
| `progress` | `sensor` | progress in percent |
| `area` | `sensor` | cleaned area |
| `duration` | `sensor` | cleaning time |
| `last_start`, `last_end` | `sensor` | start and end of the last cleaning |
| `map` | `image`, `camera` | map of your home |
| `vacuum_mode`, `mop_mode`, `mop_intensity` | `select` | settings in the **Robot settings** section |
| `volume` | `number` | volume |
| `water_shortage` | `binary_sensor` | water shortage when “on” |
| `vacuum_error` | `sensor` | error text of the robot |
| `mop_attached`, `water_tank_attached` | `binary_sensor` | only for checks before a start (`requires`) |

</details>

<details>
<summary><b><code>controls</code></b> – start, stop and the other buttons</summary>

| Option | Default | Description |
| --- | --- | --- |
| `start_pause`, `stop`, `return_home`, `locate` | `auto` | `auto` follows what the robot supports; `false` hides the button |
| `confirm_stop_while_active` | `true` | ask before stopping a cleaning |
| `confirm_return_while_active` | `true` | ask before returning to the dock during a cleaning |

</details>

<details>
<summary><b><code>programs</code></b> – cleaning programs</summary>

| Option | Default | Description |
| --- | --- | --- |
| `acknowledgement_timeout` | `15s` | how long the card waits for the robot to confirm the start |
| `items` | – | list of programs |

Every program needs **either** `entity` **or** `action`:

| Option | Default | Description |
| --- | --- | --- |
| `entity` | – | `button` entity |
| `action` | – | dashboard action, e.g. `perform-action` for a script |
| `name` | name of the entity | label |
| `description` | – | second line, hidden on narrow cards |
| `kind` | `unknown` | `vacuum`, `mop`, `combo` or `unknown` |
| `icon` | depends on `kind` | your own icon |
| `color` | color of the card | your own icon color |
| `hidden` | `false` | hide the program for now |
| `confirmation` | – | your own texts for the confirmation: `title`, `text`, `confirm_text`, `dismiss_text` |
| `requires` | – | checks before the start |

A check under `requires`:

| Option | Default | Description |
| --- | --- | --- |
| `condition` | **Required** | name of an option under `entities`, e.g. `mop_attached` |
| `expected` | **Required** | `true`, `false`, a text or a number |
| `severity` | `warn` | `warn` points it out, `block` prevents the start, `ignore` turns the check off |
| `message` | automatic | your own text |

</details>

<details>
<summary><b><code>dock</code></b> – tanks, drying and settings of the dock</summary>

| Option | Default | Description |
| --- | --- | --- |
| `display` | `collapsed` | `expanded`, `collapsed` or `hidden` |
| `auto_expand_on_activity` | `false` | opens while the mop is drying |
| `auto_expand_on_warning` | `false` | opens when the dock has a notice |
| `show_activity_in_header` | `true` | mention drying in the summary |
| `show_warnings_in_header` | `true` | mention notices in the summary |

Under `dock.entities`:

| Option | Type | Description |
| --- | --- | --- |
| `error` | `sensor` | error text of the dock |
| `mop_drying` | `binary_sensor` | mop is drying |
| `drying_remaining` | `sensor` | remaining drying time |
| `clean_water_tank`, `dirty_water_tank`, `cleaning_solution` | `binary_sensor` | entity, or an object with `entity`, `on_is` and `name` |
| `emptying_mode` | `select` | emptying mode |
| `child_lock` | `switch` | child lock |

```yaml
dock:
  display: expanded
  entities:
    mop_drying: binary_sensor.my_robot_mop_drying
    dirty_water_tank:
      entity: binary_sensor.my_robot_dirty_water_tank
      on_is: warning
```

</details>

<details>
<summary><b><code>alerts</code></b> – which notices appear and how</summary>

| Option | Default | Description |
| --- | --- | --- |
| `enabled` | `true` | turn all notices on or off |
| `maintenance` | `true` | notices about due maintenance |
| `severities` | see below | level of each source: `info`, `warning` or `critical` |

| Source | Default |
| --- | --- |
| `robot_unavailable`, `robot_offline`, `vacuum_error`, `dock_error`, `maintenance_critical` | `critical` |
| `water_shortage`, `dock_clean_water_tank`, `dock_dirty_water_tank`, `dock_cleaning_solution`, `maintenance_warning` | `warning` |

</details>

<details>
<summary><b><code>maintenance</code> and <code>diagnostics</code></b> – remaining life and raw values</summary>

| Option | Default | Description |
| --- | --- | --- |
| `maintenance.display` | `collapsed` | `expanded`, `collapsed` or `hidden` |
| `maintenance.time_unit` | `hours` | `hours`: times and limits in operating hours; `sensor`: in the unit of the sensor |
| `maintenance.defaults.warning_below` | `20` | limit for the first notice |
| `maintenance.defaults.critical_below` | `5` | limit for “urgent” |
| `maintenance.items[]` | – | `entity`, `name`, `kind`, `warning_below`, `critical_below`, `warning_severity`, `critical_severity` |
| `diagnostics.display` | `hidden` | `expanded`, `collapsed` or `hidden` |
| `diagnostics.items[]` | – | `entity` and `name`; for `switch` entities, `confirmation: always` also asks before turning on |

</details>

<details>
<summary><b>More options</b> – animation, error values, state mapping</summary>

| Option | Default | Description |
| --- | --- | --- |
| `animations.enabled` | `true` | turn animations on or off |
| `animations.intensity` | `subtle` | `none`, `subtle` or `expressive` |
| `animations.respect_reduced_motion` | `true` | respect the system setting for reduced motion |
| `error_handling.clear_states` | `["0", none, ok, no_error]` | values that mean “no error” |
| `error_handling.show_raw_unknown_states` | `true` | show an unknown status as reported |
| `state_map.activity` | – | map your own status values |
| `state_map.task_kind` | – | map values to the cleaning types `vacuum`, `mop` and `combo` |

```yaml
state_map:
  activity:
    cleaning: [segment_cleaning, zone_cleaning]
    returning: [going_to_wash_mop]
  task_kind:
    combo: [vacuum_and_mop]
```

Possible targets for `activity`: `cleaning`, `paused`, `returning`, `charging`, `docked`, `idle`, `error`, `offline` and `unavailable`.

</details>

## ❓ FAQ

<details>
<summary><b>After the update, everything looks the same as before.</b></summary>

The browser is still using the old file. If you installed the card manually, increase the number behind `?v=` in the resource and reload the page. In the Home Assistant app, resetting the frontend cache in the app settings helps.

</details>

<details>
<summary><b>“Custom element doesn't exist: vacuum-control-card”</b></summary>

The resource is missing or has the wrong type. Check under **Settings → Dashboards → ⋮ → Resources** that it is listed as a **JavaScript module** and that the address is correct.

</details>

<details>
<summary><b>My programs or the “Stop” button have disappeared.</b></summary>

This is on purpose: no program can start while the robot is working, and there is nothing to stop while it stands still. Both come back as soon as they make sense. If a button is always missing, your robot does not support the function according to Home Assistant.

</details>

<details>
<summary><b>A maintenance notice appears although the maintenance list is turned off.</b></summary>

The notice belongs to the notices, not to the list. Turn off **Due maintenance** under **Content**, or change the limit in the **Maintenance** block.

</details>

<details>
<summary><b>16 operating hours left – when is that?</b></summary>

That depends on how long your robot cleans each day. At one hour a day, it is about 16 days; at half an hour, about a month. Depending on your settings, Home Assistant shows the same value as “16 h” or “0d 16h”; it always means running time, not a date.

</details>

<details>
<summary><b>A tank reports a problem although everything is fine.</b></summary>

In that case, “on” means something else for your sensor. Define the [meaning](#what-does-on-mean-for-a-tank) in the **Dock** block.

</details>

<details>
<summary><b>It says “Status unknown (…)”, or shows an error that is none.</b></summary>

Your integration uses a value that the card does not know. Map it to a state with `state_map`, or add it to `error_handling.clear_states` if it means “no error”. Values you enter there replace the default list.

</details>

<details>
<summary><b>Can I change the language?</b></summary>

The card follows the language of your Home Assistant profile: German for a German profile, English otherwise. Names and some states come from your integration.

</details>

## 🤝 Contributing

Found a bug or have an idea? Feel free to open an [issue](https://github.com/flrnx23/vacuum-control-card/issues). It helps to mention your robot, the integration you use and the YAML configuration of the card.

How to run the project locally is described in the [development guide](./DEVELOPMENT.md) (German). All news can be found in the [changelog](./CHANGELOG.md) (German).

Released under the [MIT license](./LICENSE).
