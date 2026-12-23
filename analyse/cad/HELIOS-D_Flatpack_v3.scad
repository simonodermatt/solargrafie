// ============================================================================
// HELIOS-D Flatpack v3 - Parametrisches 3D-Druck-Modell (OpenSCAD)
// ============================================================================
// Koaxiale D-Profil-Solargrafie-Kamera (OHNE Absorberkammer)
// Papierformat: 13x18 cm (127 x 178 mm) PE/RC quer
// Lochblende:   Edelstahl 1.4310, t = 0.025 mm, Ø = 0.31 mm (aufgeklemmt)
// Zusammenhalt: 2x Edelstahl-Gewindestab M4 x 162 mm + Rändelmuttern
//               (alternativ 2x UV-Kabelbinder 4.8 mm durch dieselben Ösen)
// Montage:      Hintere 44-mm-Flossen an Deckel & Boden (2x Kabelbinder-
//               Schlitze 10x4 mm + V-Kerbe für Pfosten + plane Tape-Fläche)
// Neigung:      Optionales Distanzstück unten: 26 mm (+10°) / 39 mm (+15°)
//
// DRUCKEMPFEHLUNG:
//   Material:   ASA SCHWARZ (UV- & hitzefest bis ~95°C) - KEIN PLA!
//   Schicht:    0.2 mm | Perimeter: 4-5 | Deck-/Bodenschichten: >= 6
//   Infill:     40-100% | Support: KEINER nötig (alle Teile liegen flach!)
//   Toleranz:   zuerst `part = "test"` drucken, um die Nut-Passung zu prüfen!
// ============================================================================

part = "plate_base_lid"; // "base_lid" | "front" | "shutter" | "visor" | "spacer10" | "spacer15" | "assembly"

// --- Hauptparameter (mm) ---
R_paper      = 57.3;   // konstanter Radius = Brennweite f für 178° H-FOV
paper_clear  = 1.5;    // Abstand Papier -> Rückwand
R_back       = R_paper + paper_clear; // 58.8 mm
R_out        = 64.0;   // Außenradius (128 mm Breite)

tol          = 0.25;   // FDM-Spiel (ggf. 0.15 - 0.35 anpassen)
back_t       = 0.9;    // flexible schwarze PP-Platte (oder 0.5 mm Alu)
paper_t      = 0.4;    // PE/RC Fotopapier

front_w      = 128.0;
front_h      = 146.0;
front_t      = 4.0;
paper_h      = 127.0;
pin_from_top = 22.0;   // WICHTIG (Invertierung!): Loch HOCH setzen!

plate_t      = 8.0;    // Dicke Boden-/Deckelplatte
groove_d     = 5.0;    // Nuttiefe Rückwand
paper_gd     = 3.5;    // Nuttiefe Papier

ear_x        = -2.0;   // seitliche M4-Ösen
ear_z        = 70.0;   // Mitte ±70 mm -> Gesamtbreite 154 mm
ear_hole_d   = 4.5;

tab_w        = 44.0;   // hintere Montage-Flosse
tab_end      = -76.0;  // ebene Rückfläche bei x = -76 mm (81 mm Gesamttiefe)
slot_w       = 10.0;
slot_h       = 4.0;

$fn = 96;

module half_disk(r) {
    intersection() {
        circle(r = r);
        translate([-r - 1, -r - 1]) square([r + 1, 2 * r + 2]);
    }
}

module d_profile_2d(r_arc, front_ext = 5.0) {
    union() {
        half_disk(r_arc);
        translate([0, -r_arc]) square([front_ext, 2 * r_arc]);
    }
}

// --- 1. Boden- & Deckelplatte (2x drucken!) ---
module base_lid(with_sight = true) {
    difference() {
        union() {
            // Grundkörper D-Profil
            linear_extrude(height = plate_t)
                d_profile_2d(R_out, 5.0);
            // 2 seitliche M4-Klemm-Ösen (Gesamtbreite 154 mm)
            for (s = [-1, 1]) {
                translate([ear_x, s * ear_z, 0])
                    linear_extrude(height = plate_t)
                        offset(r = 3) square([8, 8], center = true);
            }
            // Hintere Montage-Flosse (44 mm breit, bis x = -76 mm)
            translate([tab_end, -tab_w/2, 0])
                cube([-tab_end - 52, tab_w, plate_t]);
            // Vertikale Tape-Anlagefläche (+6 mm Rippe -> 44 x 14 mm plan!)
            translate([tab_end, -tab_w/2, 0])
                cube([4.0, tab_w, plate_t + 6.0]);
        }

        // Äußere Halbkreis-Nut (Rückwand R=58.8 mm)
        translate([0, 0, plate_t - groove_d])
            linear_extrude(height = groove_d + 0.5)
                difference() {
                    half_disk(R_back + (back_t + tol)/2);
                    half_disk(R_back - (back_t + tol)/2);
                }

        // Innere Halbkreis-Nut (Fotopapier R=57.3 mm)
        translate([0, 0, plate_t - paper_gd])
            linear_extrude(height = paper_gd + 0.5)
                difference() {
                    half_disk(R_paper + 0.8);
                    half_disk(R_paper - 0.8);
                }

        // Gerade Front-Nut (Frontplatte 4 mm + Spiel)
        translate([-(front_t + tol)/2 + 1.0, -(R_back + 1.5), plate_t - groove_d])
            cube([front_t + tol, 2 * (R_back + 1.5), groove_d + 0.5]);

        // 2x M4-Durchgangsbohrung (auch für 4.8 mm Kabelbinder!)
        for (s = [-1, 1]) {
            translate([ear_x, s * ear_z, -1])
                cylinder(h = plate_t + 2, d = ear_hole_d);
        }

        // 2x Kabelbinder-Schlitze (10 x 4 mm) in Montage-Flosse
        for (s = [-1, 1]) {
            translate([tab_end + 4.5, s * 11.5 - slot_w/2, -1])
                cube([slot_h, slot_w, plate_t + 8]);
        }

        // Mittige V-Kerbe hinten für runde Pfosten / Äste
        translate([tab_end, 0, -1])
            rotate([0, 0, 45])
                cube([4.6, 4.6, plate_t + 8], center = false);

        // Optionale Peilrille an Unterseite (= Außenseite Deckel!)
        if (with_sight) {
            translate([-28, -1.0, -0.1])
                cube([32, 2.0, 1.2]);
        }
    }
}

// --- 2. Frontplatte (1x drucken, Lochblende 0.025 mm vormontieren!) ---
module front_plate() {
    pin_y = front_h - ((front_h - paper_h)/2 + pin_from_top); // 114.5 mm von unten!
    difference() {
        union() {
            // Hauptplatte (liegt flach im Druckbett: x = Breite, y = Höhe, z = Dicke)
            cube([front_w, front_h, front_t]);
            // Seitliche Einschub-Stege für Rückwand-Schutz (innen)
            translate([0, 0, front_t]) cube([4, front_h, 2]);
            translate([front_w - 4, 0, front_t]) cube([4, front_h, 2]);
        }

        // 120°-Senkfase + Öffnung für 0.025 mm Edelstahl-Shimfolie (Ø 6 mm frei)
        translate([front_w/2, pin_y, -0.1])
            cylinder(h = front_t + 0.2, d1 = 16.0, d2 = 6.0);

        // Rückseitige Tasche für 25 x 25 mm Shimfolie (tiefe 0.6 mm)
        translate([front_w/2 - 12.6, pin_y - 12.6, front_t - 0.6])
            cube([25.2, 25.2, 0.8]);

        // Steckschlitz für Tropfnase (25 mm über Loch!)
        translate([front_w/2 - 26.2, pin_y + 25.0 - 1.6, -0.1])
            cube([52.4, 3.2, front_t + 0.2]);

        // 2x kleine Anschlag-Löcher M3 für Schiebeverschluss-Führung
        translate([front_w/2 - 16, pin_y, -0.1]) cylinder(h = front_t + 0.2, d = 3.2);
        translate([front_w/2 + 30, pin_y, -0.1]) cylinder(h = front_t + 0.2, d = 3.2);
    }
}

// --- 3. Schiebeverschluss (1x) ---
module shutter() {
    union() {
        cube([34, 24, 2.0]);
        translate([28, 2, 2.0]) cube([4, 20, 3.0]); // Griff-Steg
    }
}

// --- 4. Tropfnase / Regenschutz (1x) ---
module rain_visor() {
    union() {
        cube([52, 14, 3.0]);
        translate([0, 14, 0])
            rotate([-40, 0, 0])
                cube([52, 6.5, 2.5]);
    }
}

// --- 5. Distanzstück untere Montage-Flosse (+10° = 26 mm | +15° = 39 mm) ---
module tilt_spacer(depth_mm = 26.0, deg = 10.0) {
    difference() {
        cube([depth_mm, tab_w, plate_t + 6.0]);
        // Schräge Rückseite für vollflächiges Wand-Tape!
        translate([depth_mm, -1, -1])
            rotate([0, -deg, 0])
                cube([20, tab_w + 2, plate_t + 16]);
        // 2x Kabelbinder-Durchgang (fluchtet mit Boden-Flosse)
        for (s = [-1, 1]) {
            translate([depth_mm/2 - 2, tab_w/2 + s * 11.5 - slot_w/2, -1])
                cube([slot_h + 1, slot_w, plate_t + 10]);
        }
        // V-Kerbe hinten für Pfosten
        translate([depth_mm, tab_w/2, -1])
            rotate([0, 0, 45])
                cube([4.6, 4.6, plate_t + 10]);
    }
}

// --- Auswahl ---
if (part == "plate_base_lid") {
    base_lid(true);
    translate([0, 165, 0]) base_lid(false);
} else if (part == "base_lid") {
    base_lid(true);
} else if (part == "front") {
    front_plate();
} else if (part == "shutter") {
    shutter();
} else if (part == "visor") {
    rain_visor();
} else if (part == "spacer10") {
    tilt_spacer(26.0, 10.0);
} else if (part == "spacer15") {
    tilt_spacer(39.0, 15.0);
}
