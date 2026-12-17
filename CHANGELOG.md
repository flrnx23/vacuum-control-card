# Änderungsverlauf

Alle wichtigen Änderungen an der Vacuum Control Card werden in dieser Datei festgehalten.

## 1.0.0 – 2026-12-17

### Beim Update beachten

- Wartungszeiten sind jetzt Betriebsstunden: Anzeige und Grenzen verwenden Stunden, auch wenn der Sensor in Home Assistant auf Tage oder Sekunden eingestellt ist („noch 16 Betriebsstunden“ statt „0 T, 16h“). `warning_below` und `critical_below` müssen angepasst werden, wenn sie bisher in einer anderen Zeiteinheit eingetragen waren. `maintenance.time_unit: sensor` behält die Einheit des Sensors bei.

### Neu und geändert

- Hinweise sind standardmäßig sichtbar, können jetzt aber vollständig deaktiviert werden.
- Die Kritikalität von Roboter-, Stations-, Tank-, Wasser- und Wartungshinweisen ist frei konfigurierbar.
- Wartungspunkte unterstützen individuelle Grenzwerte und Kritikalitäten für „fällig“ und „dringend“.
- Der visuelle Editor zeigt nur relevante Hinweisquellen und erlaubt die Wartungseinstellungen einzeln pro Eintrag.
- Die gesamte Karte ist neu gestaltet: ein klarer Kopfbereich, eine deutliche Hauptaktion und ruhige Zeilen statt vieler einzelner Kästen.
- Die Karte verwendet die Farbe, mit der Home Assistant aktive Saugroboter darstellt. „Dynamisch und farbig“ (bisher „Akzentreich“) verwendet die Hauptfarbe des Themes.
- Auf breiten Karten ab 760 px stehen Steuerung und Zusatzbereiche nebeneinander.
- Es werden nur Aktionen angeboten, die gerade etwas bewirken; „Zur Station“ fehlt zum Beispiel, solange der Roboter lädt.
- Während einer Reinigung oder Störung blendet die Karte Programme aus (außer in der Dichte „Kompakt“).
- Das Kartenbild erscheint während der Reinigung automatisch oben, wenn der Bereich „Karte“ eingeblendet ist.
- Kritische Hinweise stehen direkt unter dem Namen und nennen den Zeitpunkt; fällige Wartung zeigt die Wartungszeile selbst.
- Kompakte Karten ohne Zusatzinhalte lassen sich auf eine einzige Rasterzeile verkleinern.
- Die Station hat in der Ansicht „Roboter und Station“ einen eigenen Bereich mit einer Zusammenfassung; die Ansicht „Nur Station“ ist neu gestaltet und beginnt mit den Tanks als Kacheln.
- Ohne fällige Wartung nennt die Wartungszeile den nächsten Punkt.
- Hinweise auf fällige Wartung lassen sich getrennt von allen anderen Hinweisen ausschalten (`alerts.maintenance: false`).
- Der visuelle Editor besteht aus einklappbaren Blöcken mit Zusammenfassung und zeigt den aktuellen Wert neben jeder Wartungsgrenze.
- Programme und Bereiche verwenden Material-Symbole, Schalter die von Home Assistant gewohnte Form.
- Die Batterieanzeige verwendet Home-Assistant-Symbole mit eigenen Lade- und Niedrigzuständen.
- Kritische Hinweise werden unabhängig von ihrer Erzeugungsreihenfolge vor Warnungen und Informationen sortiert.
- Roboter- und Stationsfehler zeigen den gemeldeten Grund im Klartext statt nur „Roboterfehler“.
- Die Höhe richtet sich im Sections-Dashboard automatisch nach dem Inhalt; Karten überlappen nicht mehr und reservieren keinen leeren Platz.
- Der Batteriesensor wird ohne Konfiguration über das Gerät des Roboters gefunden, da Home Assistant den Batteriewert der `vacuum`-Entität ab 2026.8 nicht mehr bereitstellt.

### Behoben

- Änderungen im visuellen Editor erscheinen ohne lange Verzögerung in der Vorschau.
- Die Symbolfarbe der Stationskarte richtet sich nach der Station und nicht mehr nach dem Roboter.
- Auf sehr schmalen Karten werden Schalter und Namen nicht mehr abgeschnitten.
- Die geöffnete Station ist nicht mehr leer, wenn nur Fehler und Mopp-Trocknung eingerichtet sind.
- In der Kartenauswahl von Home Assistant führt ein Link zur Dokumentation.
- Bestätigungsdialoge benennen die Aktion („Stoppen“, „Zur Station“, „Ausschalten“) statt immer „Starten“ und zeigen Namen statt Entity-IDs.
- „Programm wählen“ öffnet ausgeblendete Programme jetzt tatsächlich.
- Rückmeldungen wie „Befehl wurde gesendet.“ verschwinden nach einigen Sekunden und verändern die Höhe der kompakten Karte nicht mehr.
- Das Kartenbild wird neu geladen, sobald die Bild-Entität aktualisiert wurde.
- Die verbleibende Trocknungszeit ist auch auf schmalen Karten sichtbar.
- Auswahlfelder zeigen sofort den aktuellen Wert und verwenden die Übersetzungen von Home Assistant.
- Konfigurationsfehler erscheinen auf Deutsch oder Englisch, passend zur Profilsprache.
- Die Karte wird nur noch neu gezeichnet, wenn sich eine verwendete Entität ändert.
- `animations.respect_reduced_motion`, `error_handling.show_raw_unknown_states` und `--vacuum-control-card-spacing` wirken jetzt wie vorgesehen.

## 0.2.0 – 2026-08-15

- Der Standard zeigt nur noch die wichtigsten Roboterfunktionen und verzichtet auf technische Detailbereiche.
- Aktuelle und letzte Reinigung erscheinen als schlanke Informationszeile statt als großer Statusblock.
- Ein animierter Roboter visualisiert eine laufende Reinigung und respektiert reduzierte Bewegung.
- Die Hauptaktionen bilden eine ruhige, zusammenhängende und responsive Steuerleiste.
- Hinweise können vollständig ausgeblendet werden; kritische Roboterfehler bleiben im Hauptstatus erkennbar.
- Die kombinierte Station verwendet nur noch eine aufklappbare Statuszeile, während die reine Stationsansicht umfangreicher bleibt.
- Der visuelle Editor zeigt nur Einstellungen und Entitäten, die zur gewählten Ansicht und den aktivierten Bereichen passen.

## 0.1.1 – 2026-08-15

- Einstellungen im visuellen Karteneditor werden für bessere Lesbarkeit einzeln pro Zeile dargestellt.
- Zu schmale Entity-Auswahlfelder und horizontales Scrollen im Einstellungsdialog wurden vermieden.
- Programme und Hauptaktionen passen sich auf schmalen Karten lesbarer an; die Mindestgröße wächst mit dem konfigurierten Inhalt.
- Inaktive Flächen- und Zeitwerte werden eindeutig als letzte Reinigung dargestellt, während Fortschritt nur bei einer laufenden Reinigung erscheint.
- Wartungshinweise werden kompakt gebündelt und zeigen den dringendsten verbleibenden Wert.
- Stationsdetails, Robotereinstellungen und technische Diagnose sind eindeutiger benannt; Informationsaktionen verwenden klare Symbole.

## 0.1.0 – 2026-08-14

- Erste öffentliche Version der Karte für Saug- und Wischroboter.
- Kompakte, automatische und komfortable Darstellung für Home-Assistant-Dashboards.
- Frei wählbare Informationen, Bereiche, Programme und optionale Stationsanzeige.
- Adaptives Home-Assistant-Design sowie akzentreiche Designvariante.
- Abgesicherter Start eigener Programme mit Bestätigungsdialog.
- Visueller Karteneditor auf Deutsch und Englisch.
