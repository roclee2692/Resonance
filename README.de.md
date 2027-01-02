# Resonance · 共振

[简体中文](README.md) · [English](README.en.md) · [Deutsch](README.de.md)

Ein strukturiertes Gesprächswerkzeug für Paare und verheiratete bzw. zusammenlebende Partner. Beide beantworten nacheinander unabhängig voneinander Szenariofragen und vergleichen anschließend Dimensionsprofile im Radardiagramm, Unterschiede und Gesprächsimpulse. Es ist weder eine Beziehungsprognose noch ein klinischer Test, eine Diagnose oder ein Kompatibilitätsurteil.

> Es gibt keine richtigen Antworten; entscheidend ist, das Denken des anderen zu verstehen.

## Funktionen und Nutzung

- Der Paarmodus betrachtet Neigungen und Erwartungen; der Ehe-/Zusammenlebensmodus selbstberichtete aktuelle Verhaltensmuster.
- Einen Browser und einen Tab nutzen: A antwortet zuerst und übergibt danach an B. Beide verwenden denselben Sitzungs-Seed und dieselbe Fragenauswahl; kein Konto erforderlich.
- Chinesische und englische Oberfläche (die deutsche README bedeutet keine deutsche Benutzeroberfläche).
- Radardiagramm für beide Personen, Dimensionsübersicht, Gesprächsimpulse pro Dimension und PNG-Export.

Tatsächliche Fragenanzahl **pro Person** (beide beantworten sie). Maßgeblich ist der Zähler im Fragebogen: Die englische Startseite bezeichnet fälschlich die Fragenanzahl als Dimensionen, und die Full-Auswahl zeigt stets 110 an.

| Version | Quick | Standard | Full |
| --- | ---: | ---: | ---: |
| Paar | 21 (7 Dim.) | 49 (7 Dim.) | 110 (10 Dim.) |
| Ehe/Zusammenleben | 21 (7 Dim.) | 49 (7 Dim.) | 63 (7 Dim.) |

Quick/Standard ziehen Fragen je Dimension mit demselben Sitzungs-Seed; Fragen mit Gewicht ≥2 werden bevorzugt. Full verwendet höchstens elf Fragen je Dimension in der Reihenfolge der aktuellen Fragendatenbank.

## Dimensionen

| Paar: 7 Kerndimensionen | Ehe/Zusammenleben: 7 Dimensionen |
| --- | --- |
| Lebensphilosophie | Gemeinsame Lebensrichtung |
| Grundwerte | Grundwerte |
| Umgang mit Geld | Finanzielle Partnerschaft |
| Konfliktlösung | Konfliktmuster |
| Emotionale Reife | Emotionale Verbindung |
| Haltung zur Kindererziehung | Zusammenarbeit bei der Kindererziehung |
| Persönliche Entwicklung | Gemeinsame Entwicklung |

Paar Full ergänzt Alltagszusammenarbeit, Intimität und Grenzen sowie Sozial- und Lebensrhythmus. Siehe [Dimensionskonfiguration](src/data/dimensions.ts) und [Fragenbank](src/data/questions/).

## Technik

React 18, TypeScript, Vite, Tailwind CSS, Recharts und react-i18next; Mulberry32 und Fisher-Yates für Seed-basierte Auswahl; html2canvas für den PNG-Export. localStorage speichert die Sitzung; Express liefert die gebauten Dateien und die SPA-Fallback-Route, ohne Antwort-API oder Konten.

## Lokal starten

Das ursprüngliche Projekt nennt Node.js 18+. Eine unterstützte, mit den festgeschriebenen Abhängigkeiten kompatible Node.js-LTS-Version und npm verwenden.

```bash
git clone https://github.com/roclee2692/Resonance.git
cd Resonance
npm ci
npm run dev

# Production
npm run build
npm start
```

Die von Vite ausgegebene Entwicklungsadresse verwenden. `npm run build` führt die TypeScript-Prüfung durch und erstellt `dist/`; `npm start` liefert die Dateien über Express aus (Standardport 5173, über PORT konfigurierbar). Die [Render-Konfiguration](render.yaml) ist eine Deployment-Vorlage, kein Nachweis einer laufenden Instanz oder aktiver automatischer Bereitstellung.

## Datenschutz und Sitzung

Antworten, Punktwerte, Verlauf und Seed beider Personen werden im lokalen Browser-Speicher (localStorage) der Website gespeichert. Bei erneutem Öffnen im selben Browser und unter demselben Origin wird die gespeicherte Phase normalerweise automatisch fortgesetzt; es gibt weder geräteübergreifende Synchronisierung noch einen separaten Wiederherstellungslink oder eine Wiederherstellung per Konto. Gesperrter Speicher, gelöschte Websitedaten, Browsermodi oder Änderungen der Fragenbank können die Fortsetzung beeinträchtigen.

- Nur einen Tab nutzen; alte parallele Tabs können eine neuere Sitzung überschreiben. Vor Retake andere Tabs schließen.
- Die Seite kann externe Google Fonts laden. Lokal gespeicherte Antworten bedeuten weder vollständige Offline-Nutzung noch ausbleibende Netzwerkanfragen oder verschlüsselten Speicher.
- Die Ergebnis-PNG enthält beide Radarprofile und Ergebniszusammenfassungen, keine Einzelantworten; trotzdem kann sie sensible Informationen offenlegen. Wenn möglich wird die native Teilen-Funktion verwendet; andernfalls wird ein PNG-Download angefordert, möglicherweise auch nach Abbruch des Teilen-Dialogs. Retake löscht keine geteilten oder heruntergeladenen Kopien.

## Projektstruktur

- [src/components/](src/components/): Fragekarten, Radar, Dimensionsdetails, Export und Sprachumschaltung
- [src/data/](src/data/): Dimensionen, Fragen, Gesprächsimpulse und Typen
- [src/hooks/useAssessment.ts](src/hooks/useAssessment.ts): Sitzungszustand und Browser-Speicherung
- [src/pages/](src/pages/): Start, Fragebogen, Ergebnisse
- [src/utils/](src/utils/): Auswertung, Auswahl, Speicherung, Bildexport
- [src/i18n/](src/i18n/): chinesische und englische Texte

## Auswertung und Grenzen

Die Implementierung berechnet zuerst für A und B je Dimension getrennte gewichtete Fragenmittelwerte (auf eine Dezimalstelle gerundet), dann den absoluten Dimensionsabstand und dessen nach Dimensionen gewichteten Mittelwert D, nicht den Mittelwert absoluter Einzelantwortabstände.

```text
avg(A,d) = round_1(Σ(questionWeight × scoreA) / Σ(questionWeight))
gap(d)   = |avg(A,d) - avg(B,d)|
D        = Σ(dimensionWeight × gap(d)) / Σ(dimensionWeight)
```

B wird analog berechnet. Die Schwellen der Gesamtanzeige sind ≤1.2, ≤2.2, ≤3.2, >3.2; für Dimensionsübersichten gelten ≤1.5, (1.5, 3], >3. Durch die vorherige Mittelwertbildung können sich gegenläufige Unterschiede einzelner Fragen aufheben; ein Fragengewicht von 2 ist kein separates Vetokriterium. Gewichte und Schwellen sind Entwurfsheuristiken, keine validierten klinischen Kriterien oder Prognosegenauigkeiten. Antworten hängen von Kontext, Selbstauskunft und Zeitpunkt ab; gleiche Mittelwerte garantieren keine gleichen Einzelantworten.

Siehe [scoring.ts](src/utils/scoring.ts) für die Umsetzung und [Methodik](docs/METHODOLOGY.md) für Entwurfshintergrund und Literatur; daraus folgt keine psychometrische Validierung.

## Mitwirken

Szenariofragen, bessere Formulierungen, Barrierefreiheit und Übersetzungen sind willkommen. Siehe [Beitragsleitfaden](docs/CONTRIBUTING.md), [Fragenentwurf](docs/QUESTION_DESIGN.md) sowie die Vorlagen [Neue Frage](.github/ISSUE_TEMPLATE/new-question.md) und [Fehlerbericht](.github/ISSUE_TEMPLATE/bug-report.md).

## Lizenz

Die [LICENSE-Datei](LICENSE) enthält MIT © 2025 contributor; die aktuelle App-Fußzeile nennt zusätzlich „Non-commercial use only“. Diese Aussagen sind nicht konsistent. Dieses Dokument ändert die Lizenz nicht und klärt die Auslegung nicht stellvertretend für den Maintainer.
