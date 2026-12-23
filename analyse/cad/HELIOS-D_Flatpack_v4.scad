// ============================================================================
// HELIOS-D Flatpack v4 - Parametrisches 3D-Druck-Modell (OpenSCAD)
// ============================================================================
// Änderungen in v4 (Protokoll aus Prototyp-Feedback):
//   1. GETRENNTE Teile: Boden (01_boden_v4) & Deckel (02_deckel_v4)
//   2. Integrierte Regenrinne/Tropfkante direkt am Deckel (13 mm Überstand)
//   3. Erhabener Mitte-Indikator / Süd-Peilrippe oben auf dem Deckel
//   4. Frontplatte OHNE Schieber & OHNE Tropfnasen-Schlitz (sauber & dicht!)
//   5. Runde Linsen-Vertiefung AUSSEN (Ø 20.4 mm, Tiefe 1.2 mm) für Ø 20 mm
//      Lochblende (~5 mm Kunststoffrand) mit Ø 15.6 mm Weitwinkel-Durchbruch
//      und abgestufter Innen-Entlastung (1.6 mm Steg -> ~157° freies FOV!)
//   6. Linsen-Abdeckung erfolgt einfach per Alu-Tape
//   7. 3-PUNKT-FIXIERUNG: Links, Rechts UND Hinten Mitte (Ø 4.8 mm Ösen!)
//      -> kompatibel mit M4-Gewindestäben ODER schwarzen UV-Kabelbindern
//
// DRUCKEMPFEHLUNG:
//   Material:   ASA SCHWARZ (UV- & hitzefest bis ~95°C) - KEIN PLA!
//   Schicht:    0.20 mm | Perimeter: 4-5 | Deck-/Bodenschichten: >= 6
//   Support:    KEINER nötig (Deckel mit Peil-Seite NACH OBEN oder als
//               45°-Schräge drucken; Frontplatte mit Linsen-Vertiefung OBEN!)
// ============================================================================

part = "deckel"; // "boden" | "deckel" | "front" | "spacer10" | "spacer15"

R_paper      = 57.3;
R_back       = 58.8;
R_out        = 64.0;
tol          = 0.25;
back_t       = 0.9;
front_w      = 128.0;
front_h      = 146.0;
front_t      = 4.0;
paper_h      = 127.0;
pin_from_top = 22.0;  // Invertierung: Loch HOCH setzen!

plate_t      = 8.0;
groove_d     = 5.0;
paper_gd     = 3.5;

ear_x        = -2.0;
ear_y        = 70.0;  // ±70 mm -> Gesamtbreite 154 mm
hole_d       = 4.8;   // passt für M4-Stab UND 4.8 mm UV-Kabelbinder!

tab_w        = 44.0;
tab_end      = -76.0;
slot_w       = 10.0;
slot_h       = 4.0;

lens_od      = 20.4;  // Ø 20 mm Linse + 0.4 mm Druckspiel
lens_depth   = 1.2;   // bündig versenkt auf der Außenseite
lens_back_d  = 15.6;  // großer Weitwinkel-Durchbruch nach innen (~2.4 mm Rand)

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

module base_common(is_lid = false) {
    difference() {
        union() {
            linear_extrude(height = plate_t) d_profile_2d(R_out, 5.0);
            // 2 seitliche Fixier-Ösen (links & rechts)
            for (s = [-1, 1]) {
                translate([ear_x, s * ear_y, 0])
                    linear_extrude(height = plate_t)
                        offset(r = 3) square([8, 8], center = true);
            }
            // Hintere Montage-Flosse (44 mm breit) inkl. 3. Fixier-Öse hinten Mitte!
            translate([tab_end, -tab_w/2, 0])
                cube([-tab_end - 50, tab_w, plate_t]);
            // Vertikale Tape-Rippe (+6 mm -> 44 x 14 mm plane Klebefläche)
            translate([tab_end, -tab_w/2, 0])
                cube([4.0, tab_w, plate_t + 6.0]);

            // NUR DECKEL: Integrierte Regenrinne / Tropfkante vorne + Mitte-Indikator!
            if (is_lid) {
                // Regenrinne ragt 13 mm vor (x = +5..+18 mm, y = -32..+32 mm),
                // sitzt 25 mm über dem Loch -> frei bis 62.5° (+15° Tilt = 77.5°!)
                translate([4.5, -32, 0])
                    cube([13.5, 64, 4.0]);
                // Abtropfnase an Vorderkante
                translate([15.5, -32, 3.0])
                    cube([2.5, 64, 3.5]);
                // Erhabener Mitte-Indikator (Süd-Peilrippe) auf Außenseite (z = 0.. -1.8)
                translate([-62, -1.2, -1.8])
                    cube([74, 2.4, 1.8]);
                // Kleines Dreieck-Korn vorne an der Tropfkante
                translate([14, 0, -2.5])
                    cylinder(h = 2.5, r1 = 0.8, r2 = 3.2, $fn = 3);
            }
        }

        // Glatte 3.2 mm Kombi-Halbkreis-Nut (R = 56.3..59.5 mm)
        // -> nimmt 0.9 mm Rückwand (außen) UND 0.4 mm Fotopapier (innen) butterweich auf!
        translate([0, 0, plate_t - groove_d])
            linear_extrude(height = groove_d + 0.5)
                difference() {
                    half_disk(59.5);
                    half_disk(56.3);
                }

        // Gerade Front-Nut (4 mm + Spiel)
        translate([-(front_t + tol)/2 + 1.0, -(R_back + 1.5), plate_t - groove_d])
            cube([front_t + tol, 2 * (R_back + 1.5), groove_d + 0.5]);

        // 3-PUNKT-FIXIERUNG: Links, Rechts UND Hinten Mitte (Ø 4.8 mm)!
        for (s = [-1, 1]) {
            translate([ear_x, s * ear_y, -3])
                cylinder(h = plate_t + 6, d = hole_d);
        }
        translate([-69.0, 0, -3])
            cylinder(h = plate_t + 6, d = hole_d);

        // 2x Kabelbinder-Schlitze (10 x 4 mm) in Montage-Flosse (links/rechts von hinterer Öse)
        for (s = [-1, 1]) {
            translate([tab_end + 4.5, s * 13.5 - slot_w/2, -3])
                cube([slot_h, slot_w, plate_t + 12]);
        }

        // Kleine V-Kerbe hinten Mitte für runde Pfosten / Äste
        translate([tab_end, 0, -3])
            rotate([0, 0, 45])
                cube([4.4, 4.4, plate_t + 12]);

        // NUR BODEN: winzige lichtdichte Z-Ablaufkerbe (1 mm)
        if (!is_lid) {
            translate([0, -2.0, plate_t - 1.2])
                cube([6.0, 4.0, 1.5]);
        }
    }
}

module front_plate_v4() {
    pin_y = front_h - ((front_h - paper_h)/2 + pin_from_top); // 114.5 mm von unten
    difference() {
        union() {
            cube([front_w, front_h, front_t]);
            // Seitliche Innenstege (4 mm breit, 2 mm hoch) für lichtdichten Anschluss
            translate([0, 0, front_t]) cube([4, front_h, 2]);
            translate([front_w - 4, 0, front_t]) cube([4, front_h, 2]);
        }
        // AUSSEN (z=0): Runde Vertiefung Ø 20.4 mm, Tiefe 1.2 mm für Ø 20 mm Linse!
        translate([front_w/2, pin_y, -0.1])
            cylinder(h = lens_depth + 0.1, d = lens_od);

        // Durchgangsöffnung Ø 15.6 mm (ca. 2.4 mm Kleberand rundherum!)
        translate([front_w/2, pin_y, lens_depth - 0.05])
            cylinder(h = front_t - lens_depth + 0.2, d1 = lens_back_d, d2 = 20.0);

        // Weitwinkel-Innenentlastung (reduziert Reststeg auf 1.6 mm -> ±78° frei!)
        translate([front_w/2, pin_y, 2.8])
            cylinder(h = front_t, d = 22.0);
    }
}

module tilt_spacer(depth_mm = 26.0, deg = 10.0) {
    difference() {
        cube([depth_mm, tab_w, plate_t + 6.0]);
        translate([depth_mm, -1, -1])
            rotate([0, -deg, 0])
                cube([20, tab_w + 2, plate_t + 16]);
        for (s = [-1, 1]) {
            translate([depth_mm/2 - 2, tab_w/2 + s * 13.5 - slot_w/2, -1])
                cube([slot_h + 1, slot_w, plate_t + 10]);
        }
    }
}

if (part == "boden") {
    base_common(false);
} else if (part == "deckel") {
    base_common(true);
} else if (part == "front") {
    front_plate_v4();
} else if (part == "spacer10") {
    tilt_spacer(26.0, 10.0);
} else if (part == "spacer15") {
    tilt_spacer(39.0, 15.0);
}
