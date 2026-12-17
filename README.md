# Vacuum Control Card

[![Release](https://img.shields.io/github/v/release/flrnx23/vacuum-control-card?style=flat-square)](https://github.com/flrnx23/vacuum-control-card/releases)
[![HACS](https://img.shields.io/badge/HACS-Custom-41BDF5?style=flat-square)](https://hacs.xyz)
[![Lizenz](https://img.shields.io/github/license/flrnx23/vacuum-control-card?style=flat-square&label=Lizenz)](./LICENSE)

[**Deutsch**](./README.md) | [English](./README_EN.md)

**Saugroboter und Station auf einen Blick – im Look deines Home-Assistant-Themes.**

| Roboter und Station | Nur Station |
| :---: | :---: |
| ![Karte mit Roboter, Programmen und Station](docs/images/vacuum-control-card-comfortable.png) | ![Eigene Karte für die Reinigungsstation](docs/images/vacuum-control-card-station.png) |
| **Kompakt** | **Kompakt mit Programmen** |
| ![Kompakte Karte](docs/images/vacuum-control-card-compact.png) | ![Kompakte Karte während der Reinigung](docs/images/vacuum-control-card-compact-programs.png) |

Diese Dashboard-Karte für [Home Assistant](https://www.home-assistant.io/) bündelt alles rund um deinen Saug- und Wischroboter: was er gerade tut, was er als Nächstes braucht und die Tasten, die in diesem Moment sinnvoll sind. Sie passt zu jedem Hersteller und zeigt nur, was dein Gerät auch wirklich liefert.

## ✨ Funktionen

- 🤖 **Für jeden Roboter** mit einer `vacuum`-Entität, unabhängig vom Hersteller
- 🛡️ **Programme mit Rückfrage** – nichts startet aus Versehen
- 💧 **Station im Blick** – Tanks, Mopp-Trocknung und Einstellungen
- 🔧 **Klartext statt Codes** – „Hauptbürste blockiert“, „Filter: noch 12 Betriebsstunden“
- 📍 **Wohnungskarte** – erscheint während der Reinigung von selbst
- 📐 **Passt überall** – von einer Rasterzeile bis zur breiten Karte
- 🌓 **Hell, dunkel oder farbig** – übernimmt dein Theme
- 🎨 **Visueller Editor** – auf Deutsch und Englisch, mit Live-Vorschau

## Inhalt

- [Voraussetzungen](#-voraussetzungen)
- [Installation](#-installation)
- [Erste Schritte](#-erste-schritte)
- [Ansichten, Bereiche und Größe](#-ansichten-bereiche-und-größe)
- [Reinigungsprogramme](#-reinigungsprogramme)
- [Station](#-station)
- [Hinweise und Wartung](#-hinweise-und-wartung)
- [Wohnungskarte](#-wohnungskarte)
- [Aussehen](#-aussehen)
- [Alle Optionen](#-alle-optionen)
- [Häufige Fragen](#-häufige-fragen)

## 📋 Voraussetzungen

- Home Assistant **2026.6** oder neuer
- eine Integration, die deinen Roboter als `vacuum`-Entität bereitstellt

Alles andere ist optional. Fortschritt, Tanks, Wischmodus, Karte oder Wartung erscheinen, sobald du die passenden Entitäten deiner Integration auswählst.

## 📦 Installation

### Mit HACS

[![Dieses Repository in HACS öffnen](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=flrnx23&repository=vacuum-control-card&category=plugin)

Der Knopf öffnet das Repository direkt in deinem HACS. Oder von Hand:

1. HACS öffnen → **⋮** → **Benutzerdefinierte Repositories**
2. `https://github.com/flrnx23/vacuum-control-card` mit dem Typ **Dashboard** hinzufügen
3. **Vacuum Control Card** suchen und herunterladen
4. Den Browser neu laden

### Ohne HACS

1. [`vacuum-control-card.js`](./dist/vacuum-control-card.js) herunterladen und nach `/config/www/` kopieren.
2. Unter **Einstellungen → Dashboards → ⋮ → Ressourcen** eine Ressource hinzufügen:
   - URL: `/local/vacuum-control-card.js?v=1.0.0`
   - Typ: **JavaScript-Modul**
3. Den Browser neu laden.

Nach jedem Update erhöhst du die Zahl hinter `?v=`. Sonst verwendet der Browser eventuell weiter die alte Datei.

## 🚀 Erste Schritte

1. Dashboard öffnen und **bearbeiten**.
2. **Karte hinzufügen** → **Vacuum Control Card** auswählen.
3. Im Block **Basis** deinen Roboter wählen – fertig ist die erste Karte.
4. Unter **Entitäten** weitere Werte ergänzen, zum Beispiel Fortschritt, Fläche und Roboterfehler. Den Batteriesensor desselben Geräts findet die Karte selbst.
5. Unter **Inhalte** festlegen, was sichtbar ist. Fläche und Dauer schaltest du dort bei den **Schnellinformationen** ein.

![Visueller Editor mit einklappbaren Blöcken und Vorschau](docs/images/vacuum-control-card-editor.png)

Der Editor zeigt nur Blöcke, die zu deiner Auswahl passen:

| Block | Was du dort einstellst |
| --- | --- |
| **Basis** | Roboter, Name, Ansicht, Dichte und Design |
| **Inhalte** | sichtbare Bereiche und Schnellinformationen |
| **Programme** | eigene Reinigungsprogramme hinzufügen, benennen und entfernen |
| **Station** | Entitäten und Darstellung der Station |
| **Hinweise** | wie wichtig jede Quelle dargestellt wird |
| **Wartung** | Grenzen je Wartungspunkt, mit dem aktuellen Wert daneben |
| **Entitäten** | Sensoren und Einstellungen deines Roboters |

Wartungspunkte und Diagnosewerte fügst du einmalig über **Code-Editor anzeigen** hinzu, siehe [Hinweise und Wartung](#-hinweise-und-wartung).

Lieber gleich in YAML? Das genügt:

```yaml
type: custom:vacuum-control-card
entity: vacuum.my_robot
```

Vollständige Vorlagen findest du unter [Allgemein](./examples/generic-vacuum.yaml) und [Roborock](./examples/roborock.yaml).

## 📐 Ansichten, Bereiche und Größe

### Ansicht

| Ansicht | YAML | Zeigt |
| --- | --- | --- |
| **Roboter und Station** | `combined` | Roboter mit Steuerung und Programmen, darunter die Station (Standard) |
| **Nur Roboter** | `robot` | alles außer der Station |
| **Nur Station** | `dock` | Tanks, Trocknung, Einstellungen und Wartung der Station |

### Bereiche

Unter **Inhalte** schaltest du jeden Bereich einzeln ein oder aus:

| Bereich | YAML | Inhalt | Von Anfang an sichtbar |
| --- | --- | --- | :---: |
| **Aktivität** | `activity` | Fortschritt, Fläche und Dauer der aktuellen oder letzten Reinigung | ✅ |
| **Steuerung** | `controls` | Starten, Pause, Stoppen, Zur Station, Orten | ✅ |
| **Programme** | `programs` | deine Reinigungsprogramme | ✅ |
| **Hinweise** | `alerts` | Störungen, Tanks und fällige Wartung | ✅ |
| **Station** | `dock` | Zustand und Einstellungen der Station | ✅ ¹ |
| **Robotereinstellungen** | `details` | Saug- und Wischmodus, Wischintensität, Lautstärke, letzte Reinigung | – |
| **Wartungsliste** | `maintenance` | Restlaufzeiten aller Wartungspunkte | – ² |
| **Karte** | `map` | Karte deiner Wohnung | – |
| **Technische Diagnose** | `diagnostics` | Rohwerte einzelner Entitäten | – ² |

¹ In der Dichte **Kompakt** schaltest du die Station bei Bedarf selbst ein.<br>
² In der Ansicht **Nur Station** sind diese Bereiche eingeschaltet. Die Diagnose braucht zusätzlich `diagnostics.display`.

Die Steuerung bietet nur an, was gerade etwas bewirkt: „Stoppen“ gibt es nur, solange der Roboter unterwegs ist, „Zur Station“ nur, wenn er nicht schon dort ist.

### Dichte und Größe

| Dichte | YAML | Geeignet für |
| --- | --- | --- |
| **Automatisch** | `auto` | die meisten Dashboards (Standard) |
| **Kompakt** | `compact` | Übersichten mit vielen kleinen Karten |
| **Komfortabel** | `comfortable` | wie Automatisch, hält im Raster aber immer eine größere Mindestbreite ein |
| **Detailliert** | `detailed` | breite Karten; die Robotereinstellungen sind gleich geöffnet |

Die Höhe richtet sich nach dem Inhalt, es bleibt also kein leerer Platz. **Kompakt** belegt ohne aufklappbare Bereiche feste Rasterzeilen. Ohne Programme, Fläche und Dauer lässt sich die kompakte Karte im Tab **Layout** sogar auf eine einzige Zeile verkleinern.

Ist die Karte mindestens 760 px breit, stehen Steuerung und Details nebeneinander:

![Breite Karte mit zwei Spalten](docs/images/vacuum-control-card-wide.png)

## 🧹 Reinigungsprogramme

Programme sind Tasten für deine eigenen Routinen, etwa „Küche saugen“ oder „Alles wischen“. Viele Integrationen stellen sie als `button`-Entitäten bereit. Du fügst sie im Block **Programme** hinzu, gibst ihnen einen Namen und wählst die Reinigungsart; daraus ergibt sich das Symbol.

Vor jedem Start fragt die Karte nach. Das lässt sich bewusst nicht abschalten.

<img src="docs/images/vacuum-control-card-confirm.png" alt="Rückfrage vor dem Start eines Programms" width="480">

Ist der Roboter unterwegs, gestört oder nicht erreichbar, blendet die Karte die Programme aus. Nur in der Dichte **Kompakt** bleiben sie stehen, damit die Karte ihre Höhe behält.

In YAML geht noch mehr, zum Beispiel ein Skript starten oder vor dem Start etwas prüfen:

```yaml
programs:
  items:
    - entity: button.my_robot_clean_everywhere
      name: Alles reinigen
      description: Alle Räume saugen und wischen
      kind: combo
      requires:
        - condition: mop_attached
          expected: true
          severity: warn
          message: Der Mopp ist nicht angebracht.
        - condition: water_shortage
          expected: false
          severity: block
          message: Bitte zuerst Wasser auffüllen.
    - name: Küche nach dem Essen
      icon: mdi:silverware-fork-knife
      kind: vacuum
      action:
        action: perform-action
        perform_action: script.turn_on
        target:
          entity_id: script.kitchen_after_dinner
```

`warn` zeigt den Text in der Rückfrage an, `block` verhindert den Start. Geprüft werden Entitäten, die du unter `entities` eingetragen hast.

## 💧 Station

- **Roboter und Station:** Die Station hat einen eigenen Bereich mit einer Kurzfassung wie „Bereit · Tanks in Ordnung“ oder „Mopp trocknet · noch 1 Stunde“. Ein Tippen öffnet Tanks, Trocknung und Einstellungen. Mit der Darstellung **Ausgeklappt** bleibt er immer offen.
- **Nur Station:** Die Tanks stehen als Kacheln ganz oben. So bekommt die Station auf Wunsch eine eigene Karte neben der des Roboters.

### Was bedeutet „on“ bei einem Tank?

Integrationen verwenden „on“ unterschiedlich: Mal heißt es „Problem“, mal „Tank eingesetzt“. Die Karte zeigt deshalb zunächst genau das, was Home Assistant meldet. Im Block **Station** kannst du die Bedeutung festlegen:

| Auswahl im Editor | YAML `on_is` | „on“ wird zu | „off“ wird zu |
| --- | --- | --- | --- |
| **Wie von Home Assistant gemeldet** | `unknown` | Text aus Home Assistant | Text aus Home Assistant |
| **In Ordnung** | `ok` | ✅ In Ordnung | ⚠️ Prüfen |
| **Warnung** | `warning` | ⚠️ Prüfen | ✅ In Ordnung |
| **Vorhanden / eingesetzt** | `installed` | ✅ Vorhanden | ⚠️ Fehlt |
| **Fehlt** | `missing` | ⚠️ Fehlt | ✅ Vorhanden |
| **Aktiv** | `active` | Ein | Aus |

Sobald die Bedeutung feststeht, meldet sich die Karte auch mit einem eigenen Hinweis, wenn ein Tank Aufmerksamkeit braucht.

## 🔔 Hinweise und Wartung

<img src="docs/images/vacuum-control-card-alerts.png" alt="Karte mit Störung, Tankhinweis und fälliger Wartung" width="480">

Die Karte meldet Störungen von Roboter und Station, Wassermangel, Tanks und fällige Wartung. Für jede Quelle wählst du im Block **Hinweise** die Stufe:

- **Kritisch** steht hervorgehoben direkt unter dem Namen. Bei fälliger Wartung färbt sich stattdessen die Wartungszeile.
- **Warnung** und **Information** erscheinen als ruhige Zeile.
- In der Dichte **Kompakt** zeigt ein Symbol oben rechts den wichtigsten Hinweis, damit die Karte ihre Höhe behält.

### Wartungspunkte einrichten

Jeder Punkt ist ein Sensor mit einem Restwert, zum Beispiel in Stunden oder Prozent. Trage ihn über **Code-Editor anzeigen** ein:

```yaml
maintenance:
  items:
    - entity: sensor.my_robot_filter_remaining
      name: Filter
      warning_below: 15
      critical_below: 3
    - entity: sensor.my_robot_dock_brush_remaining
      name: Dockbürste
      kind: dock_brush
```

- Zeiten sind **Betriebsstunden**: Sie laufen nur weiter, während das Gerät arbeitet. `15` heißt also 15 Stunden Reinigung, egal ob dein Sensor Sekunden, Stunden oder Tage anzeigt. Andere Einheiten wie Prozent gelten unverändert.
- Ohne Angabe gelten 20 und 5.
- Der Hinweis erscheint, sobald der Rest die Grenze erreicht oder unterschreitet. Danach passt du alles bequem im Block **Wartung** an; dort steht der aktuelle Wert direkt neben der Grenze.
- Beginnt `kind` mit `dock`, gehört der Punkt zur Station. Nur solche Punkte zeigt die Ansicht **Nur Station**.

Zur Einordnung die [Intervalle von Roborock](https://github.com/Python-roborock/python-roborock/blob/main/roborock/const.py), die die Home-Assistant-Integration verwendet:

| Teil | Intervall | Sinnvolle erste Grenze |
| --- | --- | --- |
| Hauptbürste | 300 Betriebsstunden | 20 |
| Seitenbürste | 200 Betriebsstunden | 20 |
| Filter | 150 Betriebsstunden | 15 |
| Sensoren | 30 Betriebsstunden | 5 |

Zählt dein Sensor ausnahmsweise echte Kalendertage, stellst du im Block **Wartung** auf **Einheit des Sensors** um (`time_unit: sensor`).

**Fällige Wartung** und **Wartungsliste** sind zwei getrennte Haken unter **Inhalte**: Der Hinweis erscheint nur bei Bedarf, die Liste zeigt immer alle Punkte.

## 📍 Wohnungskarte

Wähle unter **Entitäten** die Karte deines Roboters (`image` oder `camera`) und schalte unter **Inhalte** den Bereich **Karte** ein. Während der Reinigung erscheint sie automatisch oben, danach wird sie wieder zu einer aufklappbaren Zeile. In der Dichte **Kompakt** bleibt sie immer aufklappbar.

Die Karte zeigt das Bild deiner Integration. Räume auf dem Bild anzutippen ist nicht möglich; dafür gibt es die Programme.

## 🎨 Aussehen

| An Dashboard/Theme angepasst | Im dunklen Theme | Dynamisch und farbig |
| :---: | :---: | :---: |
| <img src="docs/images/vacuum-control-card-comfortable.png" alt="Angepasst an das Theme" width="260"> | <img src="docs/images/vacuum-control-card-dark.png" alt="Dunkles Theme" width="260"> | <img src="docs/images/vacuum-control-card-accent.png" alt="Farbige Variante" width="260"> |

**An Dashboard/Theme angepasst** (`adaptive`) bleibt neutral und nutzt Farbe nur für Zustände und die Hauptaktion. **Dynamisch und farbig** (`accent`) verwendet die Hauptfarbe deines Themes. Den dunklen Modus übernimmt die Karte automatisch, ebenso die Systemeinstellung für reduzierte Bewegung.

<details>
<summary><b>Eigene Farben über das Theme</b></summary>

Diese Variablen kannst du in deinem Theme setzen. Ohne Angabe gelten die Werte von Home Assistant.

```yaml
Mein Theme:
  vacuum-control-card-accent-color: "#00796b"
  vacuum-control-card-border-radius: 20px
```

| Variable | Wirkung |
| --- | --- |
| `vacuum-control-card-accent-color` | Hauptaktion und aktive Zustände |
| `vacuum-control-card-success-color` | Zustand „in Ordnung“ |
| `vacuum-control-card-warning-color` | Warnungen |
| `vacuum-control-card-error-color` | Störungen |
| `vacuum-control-card-water-color` | Spur unter dem Robotersymbol beim Wischen |
| `vacuum-control-card-surface-color` | Hintergrund der Karte |
| `vacuum-control-card-control-background` | Hintergrund von Tasten und Kacheln |
| `vacuum-control-card-border-radius` | Eckenradius |
| `vacuum-control-card-spacing` | Abstand zwischen den Bereichen |
| `vacuum-control-card-animation-speed` | Dauer der Animation, z. B. `3s` |

</details>

## 🧩 Alle Optionen

Pflicht sind nur `type` und `entity`. Das meiste stellst du im visuellen Editor ein; hier steht alles, was in YAML möglich ist.

<details>
<summary><b>Grundeinstellungen</b></summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `type` | **Pflicht** | `custom:vacuum-control-card` |
| `entity` | **Pflicht** | `vacuum`-Entität des Roboters |
| `name` | Name der Entität | Überschrift der Karte |
| `icon` | automatisch | Symbol im Kopfbereich, z. B. `mdi:robot-vacuum` |
| `view` | `combined` | `combined`, `robot` oder `dock` |
| `density` | `auto` | `auto`, `compact`, `comfortable` oder `detailed` |
| `appearance` | `adaptive` | `adaptive` oder `accent` |
| `overview.items` | `[battery, progress]` ¹ | Schnellinformationen: `battery`, `progress`, `area`, `duration` |
| `sections.order` | je nach Ansicht | sichtbare [Bereiche](#bereiche) in der gewünschten Reihenfolge |

¹ Kompakt: nur `battery`.

</details>

<details>
<summary><b><code>entities</code></b> – Werte und Einstellungen des Roboters</summary>

| Option | Art | Beschreibung |
| --- | --- | --- |
| `status` | `sensor` | genauer Status, falls die `vacuum`-Entität zu wenig verrät |
| `battery` | `sensor` | Batterie in Prozent; wird am selben Gerät automatisch gefunden |
| `charging` | `binary_sensor` | lädt gerade |
| `cleaning` | `binary_sensor` | reinigt gerade |
| `progress` | `sensor` | Fortschritt in Prozent |
| `area` | `sensor` | gereinigte Fläche |
| `duration` | `sensor` | Reinigungszeit |
| `last_start`, `last_end` | `sensor` | Beginn und Ende der letzten Reinigung |
| `map` | `image`, `camera` | Karte der Wohnung |
| `vacuum_mode`, `mop_mode`, `mop_intensity` | `select` | Einstellungen im Bereich **Robotereinstellungen** |
| `volume` | `number` | Lautstärke |
| `water_shortage` | `binary_sensor` | Wassermangel bei „on“ |
| `vacuum_error` | `sensor` | Fehlertext des Roboters |
| `mop_attached`, `water_tank_attached` | `binary_sensor` | nur für Prüfungen vor dem Start (`requires`) |

</details>

<details>
<summary><b><code>controls</code></b> – Steuerung</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `start_pause`, `stop`, `return_home`, `locate` | `auto` | `auto` richtet sich danach, was der Roboter unterstützt; `false` blendet die Taste aus |
| `confirm_stop_while_active` | `true` | Rückfrage vor dem Stoppen einer Reinigung |
| `confirm_return_while_active` | `true` | Rückfrage vor der Rückkehr während einer Reinigung |

</details>

<details>
<summary><b><code>programs</code></b> – Reinigungsprogramme</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `acknowledgement_timeout` | `15s` | so lange wartet die Karte darauf, dass der Roboter den Start bestätigt |
| `items` | – | Liste der Programme |

Jedes Programm braucht **entweder** `entity` **oder** `action`:

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `entity` | – | `button`-Entität |
| `action` | – | Dashboard-Aktion, z. B. `perform-action` für ein Skript |
| `name` | Name der Entität | Beschriftung |
| `description` | – | zweite Zeile, auf schmalen Karten ausgeblendet |
| `kind` | `unknown` | `vacuum`, `mop`, `combo` oder `unknown` |
| `icon` | je nach `kind` | eigenes Symbol |
| `color` | Farbe der Karte | eigene Farbe des Symbols |
| `hidden` | `false` | Programm vorübergehend ausblenden |
| `confirmation` | – | eigene Texte der Rückfrage: `title`, `text`, `confirm_text`, `dismiss_text` |
| `requires` | – | Prüfungen vor dem Start |

Eine Prüfung unter `requires`:

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `condition` | **Pflicht** | Name einer Option unter `entities`, z. B. `mop_attached` |
| `expected` | **Pflicht** | `true`, `false`, ein Text oder eine Zahl |
| `severity` | `warn` | `warn` weist darauf hin, `block` verhindert den Start, `ignore` schaltet die Prüfung ab |
| `message` | automatisch | eigener Text |

</details>

<details>
<summary><b><code>dock</code></b> – Station</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `display` | `collapsed` | `expanded`, `collapsed` oder `hidden` |
| `auto_expand_on_activity` | `false` | öffnet sich, während der Mopp trocknet |
| `auto_expand_on_warning` | `false` | öffnet sich bei einem Hinweis der Station |
| `show_activity_in_header` | `true` | Trocknung in der Kurzfassung nennen |
| `show_warnings_in_header` | `true` | Hinweise in der Kurzfassung nennen |

Unter `dock.entities`:

| Option | Art | Beschreibung |
| --- | --- | --- |
| `error` | `sensor` | Fehlertext der Station |
| `mop_drying` | `binary_sensor` | Mopp trocknet |
| `drying_remaining` | `sensor` | verbleibende Trocknungszeit |
| `clean_water_tank`, `dirty_water_tank`, `cleaning_solution` | `binary_sensor` | Entität oder Objekt mit `entity`, `on_is` und `name` |
| `emptying_mode` | `select` | Entleerungsmodus |
| `child_lock` | `switch` | Kindersicherung |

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
<summary><b><code>alerts</code></b> – Hinweise</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `enabled` | `true` | alle Hinweise ein- oder ausschalten |
| `maintenance` | `true` | Hinweise auf fällige Wartung |
| `severities` | siehe unten | Stufe je Quelle: `info`, `warning` oder `critical` |

| Quelle | Standard |
| --- | --- |
| `robot_unavailable`, `robot_offline`, `vacuum_error`, `dock_error`, `maintenance_critical` | `critical` |
| `water_shortage`, `dock_clean_water_tank`, `dock_dirty_water_tank`, `dock_cleaning_solution`, `maintenance_warning` | `warning` |

</details>

<details>
<summary><b><code>maintenance</code> und <code>diagnostics</code></b> – Wartung und Diagnose</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `maintenance.display` | `collapsed` | `expanded`, `collapsed` oder `hidden` |
| `maintenance.time_unit` | `hours` | `hours`: Zeiten und Grenzen in Betriebsstunden; `sensor`: in der Einheit des Sensors |
| `maintenance.defaults.warning_below` | `20` | Grenze für den ersten Hinweis |
| `maintenance.defaults.critical_below` | `5` | Grenze für „dringend“ |
| `maintenance.items[]` | – | `entity`, `name`, `kind`, `warning_below`, `critical_below`, `warning_severity`, `critical_severity` |
| `diagnostics.display` | `hidden` | `expanded`, `collapsed` oder `hidden` |
| `diagnostics.items[]` | – | `entity` und `name`; bei `switch`-Entitäten fragt `confirmation: always` auch vor dem Einschalten nach |

</details>

<details>
<summary><b>Weitere Optionen</b> – Animation, Fehlerwerte, Statuszuordnung</summary>

| Option | Standard | Beschreibung |
| --- | --- | --- |
| `animations.enabled` | `true` | Animationen ein- oder ausschalten |
| `animations.intensity` | `subtle` | `none`, `subtle` oder `expressive` |
| `animations.respect_reduced_motion` | `true` | Systemeinstellung für reduzierte Bewegung beachten |
| `error_handling.clear_states` | `["0", none, ok, no_error]` | Werte, die „kein Fehler“ bedeuten |
| `error_handling.show_raw_unknown_states` | `true` | unbekannten Status im Original anzeigen |
| `state_map.activity` | – | eigene Statuswerte zuordnen |
| `state_map.task_kind` | – | Werte den Reinigungsarten `vacuum`, `mop` und `combo` zuordnen |

```yaml
state_map:
  activity:
    cleaning: [segment_cleaning, zone_cleaning]
    returning: [going_to_wash_mop]
  task_kind:
    combo: [vacuum_and_mop]
```

Mögliche Ziele für `activity`: `cleaning`, `paused`, `returning`, `charging`, `docked`, `idle`, `error`, `offline` und `unavailable`.

</details>

## ❓ Häufige Fragen

<details>
<summary><b>Nach dem Update sieht alles aus wie vorher.</b></summary>

Der Browser verwendet noch die alte Datei. Erhöhe bei manueller Installation die Zahl hinter `?v=` in der Ressource und lade die Seite neu. In der Home-Assistant-App hilft es, den Frontend-Cache in den App-Einstellungen zu leeren.

</details>

<details>
<summary><b>„Custom element doesn't exist: vacuum-control-card“</b></summary>

Die Ressource fehlt oder hat den falschen Typ. Prüfe unter **Einstellungen → Dashboards → ⋮ → Ressourcen**, ob sie als **JavaScript-Modul** eingetragen ist und die Adresse stimmt.

</details>

<details>
<summary><b>Meine Programme oder die Taste „Stoppen“ sind verschwunden.</b></summary>

Das ist Absicht: Während der Roboter arbeitet, lässt sich kein Programm starten, und im Stillstand gibt es nichts zu stoppen. Beides erscheint wieder, sobald es sinnvoll ist. Fehlt eine Taste immer, unterstützt dein Roboter die Funktion laut Home Assistant nicht.

</details>

<details>
<summary><b>Ein Wartungshinweis erscheint, obwohl die Wartungsliste ausgeschaltet ist.</b></summary>

Der Hinweis gehört zu den Hinweisen, nicht zur Liste. Schalte unter **Inhalte** den Haken **Fällige Wartung** aus oder ändere die Grenze im Block **Wartung**.

</details>

<details>
<summary><b>Noch 16 Betriebsstunden – wann ist das?</b></summary>

Das hängt davon ab, wie lange dein Roboter täglich reinigt. Bei einer Stunde am Tag sind es etwa 16 Tage, bei einer halben Stunde rund ein Monat. Home Assistant zeigt denselben Wert je nach Einstellung als „16 h“ oder „0 T, 16h“ an; gemeint ist immer die Laufzeit, nicht das Datum.

</details>

<details>
<summary><b>Ein Tank meldet ein Problem, obwohl alles in Ordnung ist.</b></summary>

Dann bedeutet „on“ bei deinem Sensor etwas anderes. Lege im Block **Station** die [Bedeutung](#was-bedeutet-on-bei-einem-tank) fest.

</details>

<details>
<summary><b>Dort steht „Status unbekannt (…)“ oder ein Fehler, der keiner ist.</b></summary>

Deine Integration verwendet einen Wert, den die Karte nicht kennt. Ordne ihn mit `state_map` einem Zustand zu oder ergänze ihn bei `error_handling.clear_states`, wenn er „kein Fehler“ bedeutet. Trägst du dort eigene Werte ein, ersetzen sie die Standardliste.

</details>

<details>
<summary><b>Kann ich die Sprache ändern?</b></summary>

Die Karte folgt der Sprache deines Home-Assistant-Profils: Deutsch bei deutschem Profil, sonst Englisch. Namen und manche Zustände stammen aus deiner Integration.

</details>

## 🤝 Mitmachen

Fehler gefunden oder eine Idee? Eröffne gern ein [Issue](https://github.com/flrnx23/vacuum-control-card/issues). Hilfreich sind dein Roboter, die verwendete Integration und die YAML-Konfiguration der Karte.

Wie du das Projekt lokal startest, steht in der [Entwicklungsanleitung](./DEVELOPMENT.md). Alle Neuerungen stehen im [Änderungsverlauf](./CHANGELOG.md).

Veröffentlicht unter der [MIT-Lizenz](./LICENSE).
