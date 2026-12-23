# HELIOS-D Flatpack v4 — 3D-Druck- & Bauhinweise

Alle 5 STL-Dateien liegen **flach auf `Z = 0`**, benötigen **keinen Support** und sind **mathematisch 100 % wasserdicht (2-Manifold) geprüft**.

## Dateien in `stl/`
| Datei | Anzahl | Änderungen / Zweck (v4) |
|---|---|---|
| `01_boden_v4.stl` | **1×** | Eigener Boden (ohne Regenrinne), glatte **`3,2 mm` Kombi-Nut** (`R=56,3–59,5 mm`, nimmt `0,9 mm` Rückwand + `0,4 mm` Fotopapier), **3× Fixier-Ösen** (links, rechts & hinten Mitte `Ø 4,8 mm`), hintere Montage-Flosse (`44×14 mm`) |
| `02_deckel_v4.stl` | **1×** | Eigener Deckel mit **integrierter Regenrinne (`13 mm` Überstand)**, **Mitte-Indikator / Süd-Peilrille** auf der Außenseite + Dreieck-Korn vorne, **3× Fixier-Ösen** & Montage-Flosse |
| `03_frontplatte_v4.stl` | **1×** | `128×146×4 mm` ohne Schieber/Schlitz! **Runde `Ø 20,4 mm × 1,2 mm` Vertiefung AUSSEN** für die `Ø 20 mm`-Linse + **`Ø 15,6 mm`** Durchbruch + **`Ø 22 mm`** Innenentlastung (**`~157°` freies FOV!**) |
| `04_distanzstueck_10deg_26mm.stl` | *1× opt.* | Untere Flosse → **`+10°` Neigung** (Ganzjahres-Sweet-Spot) |
| `05_distanzstueck_15deg_39mm.stl` | *1× opt.* | Untere Flosse → **`+15°` Neigung** (volle Sommersonne, `5,9×` heller) |

- **Parametrische Quelle:** `HELIOS-D_Flatpack_v4.scad` (OpenSCAD)
- **`1:1`-Schneideschablone Rückwand (`191 × 133 mm`):** `07_rueckwand_191x133_1zu1.svg`

## Slicer-Einstellungen (Bambu Studio / PrusaSlicer / OrcaSlicer)
- **Material:** **ASA schwarz** *(UV- & hitzefest bis ~95 °C)* — **kein PLA!**
- **Schichthöhe:** `0,20 mm` · **Perimeter:** `4–5` · **Boden-/Deckschichten:** `≥ 6` · **Infill:** `40–100 %` · **Support:** **Aus**
- **Druckorientierung:** Alle Teile genau so drucken wie exportiert (`03_frontplatte_v4.stl` liegt mit der runden `Ø 20,4 mm`-Vertiefung **nach oben**!).

## Kurzantworten zu deinen Praxis-Fragen
- **Linse innen oder außen?** → **AUSSEN** (in der `1,2 mm` Vertiefung, bündig). Dadurch bleibt das volle Ultraweitwinkel-Sichtfeld offen und du kannst sie einfach von außen mit **Alu-Tape** über den `5 mm` Kunststoffrand aufkleben/wechseln.
- **Gewindestange oder schwarzer Kabelbinder?** → Die **`3× Ø 4,8 mm`-Ösen** (links, rechts, hinten Mitte) passen für **beides**!
  - *Schwarze UV-Kabelbinder (`4,8 × 200 mm`):* extrem günstig, leicht, ideal für Kunden-Flatpack (einfach 3 Reserve-Binder beilegen).
  - *Edelstahl-Gewindestab `M4 × 165 mm` + Rändelmuttern:* beliebig oft wiederöffnbar, höhere Anpresskraft, ideal für deine eigenen Dauer-Kameras.
- **Ist es lichtdicht oder Alu-Tape nötig?** → Die `5 mm` Nuten + **3-Punkt-Fixierung** sind im Schatten bereits dicht, aber bei **6–12 Monaten praller Sommersonne** empfehlen sich **2 kurze Streifen Alu-Tape** über die beiden vertikalen Seitennähte (Front ↔ Rückwand) + **1 Stück Alu-Tape als Linsenverschluss**. Die flexible PP-Rückwand vorher kurz gegen eine starke Taschenlampe prüfen!
