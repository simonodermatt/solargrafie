# HELIOS-D Flatpack v3 — 3D-Druck- & Zuschnitt-Dateien

Alle STL-Dateien liegen **flach auf `Z = 0`**, sind **100 % wasserdicht / manifold-geprüft** und benötigen **keinen Support**.

## Dateien in `stl/`
| Datei | Anzahl drucken | Zweck |
|---|---|---|
| `01_boden_deckel_v3.stl` | **2×** | Boden- & Deckelplatte (Doppel-Nut `R=58,8 / 57,3 mm`, M4-Ösen, hintere Montage-Flosse für Kabelbinder & Outdoor-Tape) |
| `02_frontplatte_v3.stl` | **1×** | Frontplatte `128×146×4 mm` (Lochöffnung `22 mm` unter Papier-Oberkante, Tropfnasen-Schlitz `25 mm` darüber) |
| `03_schiebeverschluss_v3.stl` | **1×** | Verschlussschieber mit Griffsteg |
| `04_tropfnase_v3.stl` | **1×** | Steckbarer Regenschutz / Tropfnase |
| `05_distanzstueck_10deg_26mm.stl` | *1× optional* | Untere Montage-Flosse → **`+10°` Neigung** (Ganzjahres-Sweet-Spot) |
| `06_distanzstueck_15deg_39mm.stl` | *1× optional* | Untere Montage-Flosse → **`+15°` Neigung** (volle Sommersonne, `5,9×` heller) |

- **Parametrische Quelle:** `HELIOS-D_Flatpack_v3.scad` (OpenSCAD — Maße/Toleranzen frei anpassbar)
- **Schneideschablone Rückwand (`1:1`):** `07_rueckwand_191x133_1zu1.svg` (`191 × 133 mm` aus `0,8–1,0 mm` schwarzem PP oder `0,5 mm` Feder-Alu)

## Empfohlene Slicer-Einstellungen (Bambu Studio / PrusaSlicer / OrcaSlicer)
- **Material:** **ASA schwarz** *(UV- & hitzefest bis ~95 °C)* — **kein PLA!**
- **Schichthöhe:** `0,20 mm` · **Perimeter/Wände:** `4–5` · **Boden-/Deckschichten:** `≥ 6`
- **Infill:** `40–100 %` *(mind. `2,4 mm` massiv gegen Durchscheinen in praller Sonne!)*
- **Support:** **Aus** (alle Teile flach drucken)
- **Tipp:** Nach dem Druck die Nut-Passung kurz mit dem PP-Streifen testen; bei Bedarf in `HELIOS-D_Flatpack_v3.scad` `tol` von `0.25` auf `0.30` erhöhen.

## Zusätzlich benötigte Zukaufteile
- **1× Lochblende:** Edelstahl `1.4310`, **`t = 0,025 mm`**, **`Ø 0,31 mm`** (auf die Rückseite der `6×6 mm`-Öffnung in der Frontplatte kleben/klemmen)
- **2× Zugstab:** Edelstahl A4 Gewindestange **`M4 × 162 mm`** + **`4× Rändelmutter M4`** *(alternativ 2× UV-Kabelbinder `4,8 mm`)*
- **Montage:** `2×` UV-Kabelbinder (Pfosten/Ast) **oder** `2×` Streifen Outdoor-Doppelklebeband (`3M VHB`, Wand)
