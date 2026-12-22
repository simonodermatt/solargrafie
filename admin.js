// Initialisiere Supabase
const supabaseClient = supabase.createClient(
  APP_CONFIG.SUPABASE_URL,
  APP_CONFIG.SUPABASE_ANON_KEY,
);

// DOM Elemente (Tabs)
const tabBtnSolargrafien = document.getElementById("tab-btn-solargrafien");
const tabBtnGuide = document.getElementById("tab-btn-guide");
const tabBtnAnalyse = document.getElementById("tab-btn-analyse");
const tabBtnTranslations = document.getElementById("tab-btn-translations");
const tabBtnUsers = document.getElementById("tab-btn-users");
const tabSolargrafien = document.getElementById("tab-solargrafien");
const tabGuide = document.getElementById("tab-guide");
const tabAnalyse = document.getElementById("tab-analyse");
const tabTranslations = document.getElementById("tab-translations");
const tabUsers = document.getElementById("tab-users");
const adminLangSelect = document.getElementById("admin-lang-select");

// Countries tab elements
const tabCountries = document.getElementById("panel-countries");
const tabBtnCountries = document.getElementById("tab-btn-countries");
const countriesList = document.getElementById("countries-list");
const countryFormContainer = document.getElementById("country-form-container");
const countryForm = document.getElementById("country-form");
const btnNewCountry = document.getElementById("btn-new-country");
const btnCancelCountry = document.getElementById("btn-cancel-country");
const btnDeleteCountry = document.getElementById("btn-delete-country");

// DOM Elemente
const loadingContainer = document.getElementById("loading-container");
const loginContainer = document.getElementById("login-container");
const dashboardContainer = document.getElementById("dashboard-container");
const userEmailSpan = document.getElementById("user-email");
const btnLogin = document.getElementById("btn-login");
const btnLogout = document.getElementById("btn-logout");

// ----------------------------------------------------
// Translations & Localization
// ----------------------------------------------------
window.adminTranslations = {
  "de": {
    "admin_tab_countries": "Länder",
    "admin_tab_guide": "Anleitung",
    "admin_tab_analyse": "Kamera-Analyse",
    "admin_analyse_title": "Kamera-Analyse & 3D-Modell (HELIOS-D)",
    "admin_analyse_intro": "Wissenschaftlicher Vergleich von Bierdose, runder Bodendose und rechteckiger Box (47°–52° N) inklusive interaktiver 3D-Animation und 5-Folien-Präsentation (DE/RU).",
    "admin_analyse_kpi1": "Mittagshöhe Sommer / Winter (47° N)",
    "admin_analyse_kpi2": "HELIOS-D Panorama (13×18 cm quer)",
    "admin_analyse_kpi3": "Edelstahl-Folie (Ø 0,31 mm · 77 % @ 66°)",
    "admin_analyse_kpi4": "Hellerer Sommermittag (2,6 % → 15,1 %)",
    "admin_analyse_kpi5": "DIY-Kosten (~60 CHF Kleinserie)",
    "admin_analyse_view_3d": "3D-Modell HELIOS-D",
    "admin_analyse_view_slides": "5-Folien-Präsentation (DE/RU)",
    "admin_analyse_reload": "Neu laden",
    "admin_analyse_fullscreen": "Vollbild ↗",
    "admin_analyse_warn_title": "Wichtige Praxis-Korrektur: Lochkamera-Invertierung",
    "admin_analyse_warn_b1": "Weil sich Lichtstrahlen im Loch kreuzen, landet die hohe Sommersonne (66,4°) unten auf dem Fotopapier.",
    "admin_analyse_warn_b2": "Das Loch muss deshalb HOCH in der Kamera sitzen (15–22 % unter der oberen Papierkante, z. B. 22 mm oben / 105 mm Himmel darunter).",
    "admin_analyse_warn_b3": "Zwingend 0,025 mm Edelstahl-Shimfolie verwenden: Eine 0,11 mm Bierdosenwand lässt bei 66,4° nur 9,5 % Licht durch (Tunneleffekt).",
    "admin_analyse_shapes_title": "Vergleich der 3 Kameraformen",
    "admin_analyse_a_title": "(A) Bierdose · Zylinder",
    "admin_analyse_a_1": "Konstante horizontale Helligkeit: E(θ,α) = cos⁴(α) — kein Randabfall entlang des Horizonts.",
    "admin_analyse_a_2": "Optimal: Ø 66 × 160 mm, 13×18 cm quer, Ø 0,33 mm (f/200), +15° Neigung (155°–174° H-FOV).",
    "admin_analyse_a_3": "Ideal für: 6–12 Mon. Klassiker, Alpen, Seen, Quartier.",
    "admin_analyse_a_4": "Schwächen: PVC-Band altert durch UV/Frost, Alu beult, Müll-Verwechslungsgefahr.",
    "admin_analyse_b_title": "(B) Runde Dose · Boden",
    "admin_analyse_b_1": "360°-Azimut-Tondo (Bäume wachsen radial hinein); Äquinoktium erscheint als gerade Linie.",
    "admin_analyse_b_2": "Optimal: Ø 150 mm, Tiefe f = 25 mm, Ø 0,21 mm (f/119), 0,025-mm-Folie zwingend.",
    "admin_analyse_b_3": "Ideal für: Waldlichtung, Innenhof, Zenit-Kunstprojekte.",
    "admin_analyse_b_4": "Schwächen: Kein Horizont, Wintersonne sehr dunkel (1,3 %), Loch oben wetterexponiert.",
    "admin_analyse_c_title": "(C) Rechteckige Box",
    "admin_analyse_c_1": "Rektilineare Projektion: Alle Gebäudekanten und der Horizont bleiben exakt gerade.",
    "admin_analyse_c_2": "Optimal: 13×18 cm plan, f = 35–50 mm, Ø 0,25–0,29 mm (121°–137° H-FOV).",
    "admin_analyse_c_3": "Ideal für: Architektur, Brücken, Workshops & 1–4-Wochen-Tests.",
    "admin_analyse_c_4": "Schwächen: Bis 125× dunkler in den Ecken (cos⁴·cos⁴), Sommerbögen seitlich beschnitten.",
    "admin_analyse_opt_title": "HELIOS-D vs. SOLAR-D90 (Konstruktions-Synthese)",
    "admin_analyse_th_param": "Kennwert",
    "admin_analyse_row_geom": "Geometrie",
    "admin_analyse_hd_geom": "Koaxiales D-Profil (R = 57,3 mm, Loch x = 0)",
    "admin_analyse_d90_geom": "Exzentrisches D-Profil (Ø 90 mm, x = +34 mm)",
    "admin_analyse_row_fov": "Horizontaler FOV",
    "admin_analyse_row_edge": "Helligkeit Horizont ±70°",
    "admin_analyse_row_pin": "Brennweite / Loch",
    "admin_analyse_row_cli": "Klimaschutz & Papier",
    "admin_analyse_cli_val": "IP65, Doppel-Lichtfalle, EPDM-O-Ringe, ePTFE M12×1,5, 28 g Silicagel, 13×18 cm PE/RC klebstofffrei",
    "admin_guide_title": "Anleitung: Neue Solargrafien erfassen",
    "admin_guide_intro": "Kurze Schritt-für-Schritt-Hilfe für Mitwirkende – so erfasst du neue Einträge sauber und vollständig.",
    "admin_guide_step1_title": "Neuen Eintrag anlegen & Pflichtfelder",
    "admin_guide_step1_b1": "Im Bereich «Solargrafien» auf «Neu» klicken, um ein leeres Formular zu öffnen.",
    "admin_guide_step1_b2": "Titel, Standort (Breiten-/Längengrad) und «Datum Placed» sind Pflichtfelder.",
    "admin_guide_step2_title": "Standort genau setzen",
    "admin_guide_step2_b1": "Klicke auf «Auf Karte wählen», suche die Adresse oder setze den Pin direkt auf der Karte und übernimm die Position.",
    "admin_guide_step2_b2": "Tipp für Privatsphäre: Bei privaten Orten (z.B. eigener Balkon) die Position leicht versetzt setzen.",
    "admin_guide_step3_title": "Zeitraum & Status",
    "admin_guide_step3_b1": "«Datum Placed» = Tag, an dem die Dose aufgehängt wurde; «Datum Opened» = Tag der Abnahme.",
    "admin_guide_step3_b2": "«Datum Opened» darf nicht vor «Datum Placed» liegen.",
    "admin_guide_step3_b3": "Solange die Dose noch hängt, «Datum Opened» einfach leer lassen – der Eintrag erscheint dann als aktiv.",
    "admin_guide_step4_title": "Bilder hochladen",
    "admin_guide_step4_b1": "Hauptbild (finaler Scan), Dokumentations-Foto (Dose vor Ort) und optional Roh-Scan (RAW).",
    "admin_guide_step4_b2": "Erlaubte Formate: JPG, PNG, WebP oder TIFF.",
    "admin_guide_step4_b3": "Ein Vorschaubild (Thumbnail) für die Karte wird beim Speichern automatisch erzeugt.",
    "admin_guide_step5_title": "Owner & Kamera-Details",
    "admin_guide_step5_b1": "Owner muss ein @ enthalten (z.B. @instagram oder name@domain.ch) und mit Enter bestätigt werden.",
    "admin_guide_step5_b2": "Kamera (z.B. Getränkedose), Fotopapier, Kommentar Status und Notizen nach Bedarf ergänzen.",
    "admin_guide_step6_title": "Sonnen- & Wetter-Daten berechnen",
    "admin_guide_step6_b1": "Sobald Standort, «Datum Placed» und «Datum Opened» ausgefüllt sind, auf «Daten automatisch berechnen» klicken.",
    "admin_guide_step6_b2": "Belichtungstage, bewölkte Tage, sichtbare Bögen sowie max./min. Sonnenhöhe werden automatisch berechnet.",
    "admin_guide_step6_b3": "Danach unten rechts auf «Speichern» klicken, damit die Werte übernommen werden.",
    "admin_guide_warn_title": "Worauf besonders achten?",
    "admin_guide_warn_b1": "Lade nur Bilder hoch, an denen du die Rechte besitzt bzw. für die eine Einwilligung vorliegt.",
    "admin_guide_warn_b2": "Alle Angaben im Feld «Owner» sind öffentlich auf der Karte sichtbar – keine privaten Daten eintragen, die nicht öffentlich sein sollen.",
    "admin_guide_warn_b3": "Mit der Rolle «Erfasser» kannst du nur deine eigenen Einträge bearbeiten oder löschen.",
    "admin_guide_warn_b4": "Nach jeder Änderung unbedingt auf «Speichern» klicken und die Darstellung kurz auf der Karte prüfen."
  },
  "en": {
    "admin_tab_countries": "Countries",
    "admin_tab_guide": "Guide",
    "admin_tab_analyse": "Camera Analysis",
    "admin_analyse_title": "Camera Analysis & 3D Model (HELIOS-D)",
    "admin_analyse_intro": "Scientific comparison of beer can, flat round can and rectangular box (47°–52° N) including interactive 3D animation and 5-slide presentation (DE/RU).",
    "admin_analyse_view_3d": "3D Model HELIOS-D",
    "admin_analyse_view_slides": "5-Slide Deck (DE/RU)",
    "admin_analyse_reload": "Reload",
    "admin_analyse_fullscreen": "Fullscreen ↗",
    "admin_guide_title": "Guide: Adding New Solargraphs",
    "admin_guide_intro": "Quick step-by-step guide for contributors – how to enter new records cleanly and completely.",
    "admin_guide_step1_title": "Create New Entry & Required Fields",
    "admin_guide_step1_b1": "In the \"Solargraphs\" tab, click \"New\" to open an empty form.",
    "admin_guide_step1_b2": "Title, location (latitude/longitude) and \"Date Placed\" are required fields.",
    "admin_guide_step2_title": "Set Location Accurately",
    "admin_guide_step2_b1": "Click \"Select on map\", search for an address or place the pin directly on the map and confirm the position.",
    "admin_guide_step2_b2": "Privacy tip: For private locations (e.g. your own balcony), place the pin slightly offset.",
    "admin_guide_step3_title": "Time Period & Status",
    "admin_guide_step3_b1": "\"Date Placed\" = day the camera can was installed; \"Date Opened\" = day it was collected.",
    "admin_guide_step3_b2": "\"Date Opened\" must not be earlier than \"Date Placed\".",
    "admin_guide_step3_b3": "While the camera is still exposed, leave \"Date Opened\" empty – the entry will appear as active.",
    "admin_guide_step4_title": "Upload Images",
    "admin_guide_step4_b1": "Main image (final scan), documentation photo (camera on site), and optional raw scan (RAW).",
    "admin_guide_step4_b2": "Allowed formats: JPG, PNG, WebP or TIFF.",
    "admin_guide_step4_b3": "A thumbnail preview for the map is generated automatically when saving.",
    "admin_guide_step5_title": "Owner & Camera Details",
    "admin_guide_step5_b1": "Owner must contain an @ (e.g. @instagram or name@domain.ch) and be confirmed with Enter.",
    "admin_guide_step5_b2": "Add camera type (e.g. beverage can), photo paper, comment status and notes as needed.",
    "admin_guide_step6_title": "Calculate Sun & Weather Data",
    "admin_guide_step6_b1": "Once location, \"Date Placed\" and \"Date Opened\" are filled in, click \"Calculate data automatically\".",
    "admin_guide_step6_b2": "Exposure days, cloudy days, visible arcs and max/min sun altitude are calculated automatically.",
    "admin_guide_step6_b3": "Then click \"Save\" at the bottom right so the calculated values are stored.",
    "admin_guide_warn_title": "Important Things to Keep in Mind",
    "admin_guide_warn_b1": "Only upload images for which you hold the rights or have explicit permission.",
    "admin_guide_warn_b2": "Everything entered in \"Owner\" is publicly visible on the map – do not enter private details you do not want shared.",
    "admin_guide_warn_b3": "With the \"Contributor\" (erfasser) role, you can only edit or delete your own entries.",
    "admin_guide_warn_b4": "Always click \"Save\" after making changes and briefly verify how the entry looks on the map."
  },
  "fr": {
    "admin_tab_countries": "Pays",
    "admin_tab_guide": "Guide",
    "admin_tab_analyse": "Analyse caméra",
    "admin_guide_title": "Guide : Ajouter de nouvelles solargraphies",
    "admin_guide_intro": "Guide étape par étape pour les contributeurs – comment saisir de nouvelles entrées proprement et complètement.",
    "admin_guide_step1_title": "Créer une entrée et champs obligatoires",
    "admin_guide_step1_b1": "Dans l'onglet « Solargraphies », cliquez sur « Nouveau » pour ouvrir un formulaire vide.",
    "admin_guide_step1_b2": "Le titre, la position (latitude/longitude) et la « Date Placed » sont obligatoires.",
    "admin_guide_step2_title": "Définir l'emplacement précisément",
    "admin_guide_step2_b1": "Cliquez sur « Choisir sur la carte », recherchez l'adresse ou placez le repère directement sur la carte puis validez.",
    "admin_guide_step2_b2": "Conseil confidentialité : pour les lieux privés (p. ex. votre balcon), décalez légèrement le repère.",
    "admin_guide_step3_title": "Période et statut",
    "admin_guide_step3_b1": "« Date Placed » = jour d'installation de la boîte ; « Date Opened » = jour de récupération.",
    "admin_guide_step3_b2": "La « Date Opened » ne peut pas être antérieure à la « Date Placed ».",
    "admin_guide_step3_b3": "Tant que la boîte est encore en place, laissez « Date Opened » vide : l'entrée apparaîtra comme active.",
    "admin_guide_step4_title": "Téléverser des images",
    "admin_guide_step4_b1": "Image principale (scan final), photo documentaire (boîte sur place) et scan brut (RAW) en option.",
    "admin_guide_step4_b2": "Formats autorisés : JPG, PNG, WebP ou TIFF.",
    "admin_guide_step4_b3": "Une miniature d'aperçu pour la carte est générée automatiquement lors de l'enregistrement.",
    "admin_guide_step5_title": "Propriétaire et détails de la caméra",
    "admin_guide_step5_b1": "Le champ Owner doit contenir un @ (p. ex. @instagram ou nom@domaine.ch) et être validé avec Entrée.",
    "admin_guide_step5_b2": "Complétez le type de caméra (p. ex. canette), le papier photo, le statut de commentaire et les notes selon besoin.",
    "admin_guide_step6_title": "Calculer les données solaires et météo",
    "admin_guide_step6_b1": "Une fois la position, « Date Placed » et « Date Opened » renseignées, cliquez sur « Calculer automatiquement ».",
    "admin_guide_step6_b2": "Les jours d'exposition, jours nuageux, arcs visibles et hauteurs solaires max/min sont calculés automatiquement.",
    "admin_guide_step6_b3": "Cliquez ensuite sur « Enregistrer » en bas à droite pour sauvegarder les valeurs.",
    "admin_guide_warn_title": "Points importants à respecter",
    "admin_guide_warn_b1": "Ne téléversez que des images dont vous détenez les droits ou pour lesquelles vous avez l'autorisation.",
    "admin_guide_warn_b2": "Toutes les informations du champ « Owner » sont visibles publiquement sur la carte : n'y saisissez pas de données privées.",
    "admin_guide_warn_b3": "Avec le rôle « Contributeur » (erfasser), vous ne pouvez modifier ou supprimer que vos propres entrées.",
    "admin_guide_warn_b4": "Après chaque modification, cliquez sur « Enregistrer » et vérifiez brièvement le rendu sur la carte."
  },
  "it": {
    "admin_tab_countries": "Paesi",
    "admin_tab_guide": "Guida",
    "admin_tab_analyse": "Analisi camera",
    "admin_guide_title": "Guida: Inserire nuove solargrafie",
    "admin_guide_intro": "Breve guida passo passo per i collaboratori: come inserire nuovi dati in modo pulito e completo.",
    "admin_guide_step1_title": "Creare un nuovo elemento e campi obbligatori",
    "admin_guide_step1_b1": "Nella sezione «Solargrafie», clicca su «Nuovo» per aprire un modulo vuoto.",
    "admin_guide_step1_b2": "Titolo, posizione (latitudine/longitudine) e «Data Placed» sono campi obbligatori.",
    "admin_guide_step2_title": "Impostare la posizione con precisione",
    "admin_guide_step2_b1": "Clicca su «Scegli sulla mappa», cerca l'indirizzo o posiziona il segnaposto direttamente sulla mappa e conferma.",
    "admin_guide_step2_b2": "Consiglio per la privacy: per luoghi privati (es. il proprio balcone), sposta leggermente il segnaposto.",
    "admin_guide_step3_title": "Periodo e stato",
    "admin_guide_step3_b1": "«Data Placed» = giorno in cui è stata posizionata la lattina; «Data Opened» = giorno del ritiro.",
    "admin_guide_step3_b2": "«Data Opened» non può essere precedente a «Data Placed».",
    "admin_guide_step3_b3": "Finché la lattina è ancora esposta, lascia vuoto «Data Opened»: l'elemento apparirà come attivo.",
    "admin_guide_step4_title": "Caricare le immagini",
    "admin_guide_step4_b1": "Immagine principale (scansione finale), foto documentativa (lattina sul posto) e scansione grezza (RAW) opzionale.",
    "admin_guide_step4_b2": "Formati consentiti: JPG, PNG, WebP o TIFF.",
    "admin_guide_step4_b3": "Una miniatura di anteprima per la mappa viene generata automaticamente al salvataggio.",
    "admin_guide_step5_title": "Proprietario e dettagli fotocamera",
    "admin_guide_step5_b1": "Il campo Owner deve contenere una @ (es. @instagram o nome@dominio.ch) ed essere confermato con Invio.",
    "admin_guide_step5_b2": "Aggiungi fotocamera (es. lattina), carta fotografica, stato commento e note secondo necessità.",
    "admin_guide_step6_title": "Calcolare i dati solari e meteo",
    "admin_guide_step6_b1": "Una volta inseriti posizione, «Data Placed» e «Data Opened», clicca su «Calcola dati automaticamente».",
    "admin_guide_step6_b2": "Giorni di esposizione, giorni nuvolosi, archi visibili e altezza solare max/min vengono calcolati automaticamente.",
    "admin_guide_step6_b3": "Poi clicca su «Salva» in basso a destra per salvare i valori calcolati.",
    "admin_guide_warn_title": "Aspetti importanti da ricordare",
    "admin_guide_warn_b1": "Carica solo immagini di cui detieni i diritti o per le quali hai il consenso.",
    "admin_guide_warn_b2": "Tutti i dati nel campo «Owner» sono visibili pubblicamente sulla mappa: non inserire dati privati indesiderati.",
    "admin_guide_warn_b3": "Con il ruolo «Collaboratore» (erfasser) puoi modificare o eliminare solo i tuoi inserimenti.",
    "admin_guide_warn_b4": "Dopo ogni modifica clicca sempre su «Salva» e controlla brevemente il risultato sulla mappa."
  },
  "uk": {
    "admin_tab_countries": "Країни",
    "admin_tab_guide": "Інструкція",
    "admin_tab_analyse": "Аналіз камер",
    "admin_guide_title": "Інструкція: Додавання нових соларографій",
    "admin_guide_intro": "Коротка покрокова інструкція для учасників — як охайно та повно вносити нові записи.",
    "admin_guide_step1_title": "Створення запису та обов’язкові поля",
    "admin_guide_step1_b1": "У розділі «Соларографії» натисніть «Новий», щоб відкрити порожню форму.",
    "admin_guide_step1_b2": "Назва, місцезнаходження (широта/довгота) та «Дата встановлення» є обов’язковими полями.",
    "admin_guide_step2_title": "Точне визначення локації",
    "admin_guide_step2_b1": "Натисніть «Вибрати на карті», знайдіть адресу або поставте мітку безпосередньо на карті та підтвердіть позицію.",
    "admin_guide_step2_b2": "Порада щодо приватності: для приватних місць (наприклад, власного балкона) трохи зміщуйте мітку.",
    "admin_guide_step3_title": "Період експозиції та статус",
    "admin_guide_step3_b1": "«Дата встановлення» — день розміщення камери; «Дата відкриття» — день її зняття.",
    "admin_guide_step3_b2": "«Дата відкриття» не може бути раніше за «Дату встановлення».",
    "admin_guide_step3_b3": "Поки камера ще експонується, залиште «Дату відкриття» порожньою — запис відображатиметься як активний.",
    "admin_guide_step4_title": "Завантаження зображень",
    "admin_guide_step4_b1": "Головне зображення (фінальний скан), фото місця встановлення (банка на місці) та опціонально сирий скан (RAW).",
    "admin_guide_step4_b2": "Дозволені формати: JPG, PNG, WebP або TIFF.",
    "admin_guide_step4_b3": "Мініатюра для карти створюється автоматично під час збереження.",
    "admin_guide_step5_title": "Власник та деталі камери",
    "admin_guide_step5_b1": "Поле «Owner» має містити символ @ (напр. @instagram або name@domain.ch) і підтверджуватися клавішею Enter.",
    "admin_guide_step5_b2": "За потреби додайте опис камери (напр. бляшанка), фотопапір, статус коментаря та нотатки.",
    "admin_guide_step6_title": "Розрахунок сонячних і погодних даних",
    "admin_guide_step6_b1": "Коли локація, «Дата встановлення» та «Дата відкриття» заповнені, натисніть «Розрахувати дані автоматично».",
    "admin_guide_step6_b2": "Дні експозиції, хмарні дні, видимі дуги та макс./мін. висота сонця обчислюються автоматично.",
    "admin_guide_step6_b3": "Після цього натисніть «Зберегти» внизу праворуч, щоб зберегти обчислені значення.",
    "admin_guide_warn_title": "На що особливо звернути увагу?",
    "admin_guide_warn_b1": "Завантажуйте лише ті зображення, на які ви маєте права або згоду автора.",
    "admin_guide_warn_b2": "Усі дані в полі «Owner» є публічно видимими на карті — не вказуйте приватну інформацію, яку не хочете публікувати.",
    "admin_guide_warn_b3": "З роллю «Учасник» (erfasser) ви можете редагувати або видаляти лише власні записи.",
    "admin_guide_warn_b4": "Після кожної зміни обов’язково натискайте «Зберегти» та коротко перевіряйте запис на карті."
  },
  "ru": {
    "admin_tab_countries": "Страны",
    "admin_tab_guide": "Инструкция",
    "admin_tab_analyse": "Анализ камер",
    "admin_analyse_title": "Анализ камер и 3D-модель (HELIOS-D)",
    "admin_analyse_intro": "Научное сравнение пивной банки, круглой банки (бумага на дне) и прямоугольной коробки (47°–52° N) с интерактивной 3D-анимацией и презентацией на 5 слайдов (DE/RU).",
    "admin_analyse_kpi1": "Высота в полдень: лето / зима (47° N)",
    "admin_analyse_kpi2": "Панорама HELIOS-D (13×18 см гориз.)",
    "admin_analyse_kpi3": "Фольга нерж. (Ø 0,31 мм · 77 % при 66°)",
    "admin_analyse_kpi4": "Ярче летний полдень (2,6 % → 15,1 %)",
    "admin_analyse_kpi5": "DIY-бюджет (~60 CHF в серии)",
    "admin_analyse_view_3d": "3D-модель HELIOS-D",
    "admin_analyse_view_slides": "Презентация 5 слайдов (DE/RU)",
    "admin_analyse_reload": "Обновить",
    "admin_analyse_fullscreen": "На весь экран ↗",
    "admin_analyse_warn_title": "Важная поправка: инверсия камеры-обскуры",
    "admin_analyse_warn_b1": "Лучи пересекаются в отверстии, поэтому высокое летнее солнце (66,4°) проецируется вниз фотобумаги.",
    "admin_analyse_warn_b2": "Отверстие должно быть ВЫСОКО (15–22 % ниже верхнего края бумаги, например 22 мм сверху / 105 мм небо снизу).",
    "admin_analyse_warn_b3": "Обязательна фольга 0,025 мм: стенка пивной банки 0,11 мм пропускает при 66,4° лишь 9,5 % света (туннельный эффект).",
    "admin_analyse_shapes_title": "Сравнение 3 форм камеры",
    "admin_analyse_a_title": "(A) Пивная банка · Цилиндр",
    "admin_analyse_a_1": "Равная яркость по горизонту: E(θ,α) = cos⁴(α) — без падения света по краям.",
    "admin_analyse_a_2": "Оптимум: Ø 66 × 160 мм, 13×18 см гориз., Ø 0,33 мм (f/200), наклон +15° (155°–174° Г).",
    "admin_analyse_a_3": "Лучше для: классика 6–12 мес., Альпы, озёра, город.",
    "admin_analyse_a_4": "Минусы: изолента портится от УФ/мороза, мнется, путают с мусором.",
    "admin_analyse_b_title": "(B) Круглая банка · Дно",
    "admin_analyse_b_1": "Круг-тондо 360° (деревья растут внутрь); равноденствие — прямая линия.",
    "admin_analyse_b_2": "Оптимум: Ø 150 мм, глубина f = 25 мм, Ø 0,21 мм (f/119), фольга 0,025 мм обязательна.",
    "admin_analyse_b_3": "Лучше для: лесная поляна, двор-колодец, зенит-арт.",
    "admin_analyse_b_4": "Минусы: нет горизонта, зима очень тёмная (1,3 %), отверстие сверху открыто осадкам.",
    "admin_analyse_c_title": "(C) Прямоугольная коробка",
    "admin_analyse_c_1": "Прямолинейная проекция: все стены зданий и горизонт строго прямые.",
    "admin_analyse_c_2": "Оптимум: 13×18 см плоско, f = 35–50 мм, Ø 0,25–0,29 мм (121°–137° Г).",
    "admin_analyse_c_3": "Лучше для: архитектура, мосты, воркшопы и тесты 1–4 недели.",
    "admin_analyse_c_4": "Минусы: до 125× темнее в углах (cos⁴·cos⁴), летние дуги обрезаны по бокам.",
    "admin_analyse_opt_title": "HELIOS-D против SOLAR-D90 (синтез конструкции)",
    "admin_analyse_th_param": "Параметр",
    "admin_analyse_row_geom": "Геометрия",
    "admin_analyse_hd_geom": "Коаксиальный D-профиль (R = 57,3 мм, x = 0)",
    "admin_analyse_d90_geom": "Эксцентричный D-профиль (Ø 90 мм, x = +34 мм)",
    "admin_analyse_row_fov": "Горизонтальный FOV",
    "admin_analyse_row_edge": "Яркость горизонт ±70°",
    "admin_analyse_row_pin": "Фокус / отверстие",
    "admin_analyse_row_cli": "Климат и бумага",
    "admin_analyse_cli_val": "IP65, двойной лабиринт, кольца EPDM, клапан ePTFE M12×1,5, 28 г силикагеля, 13×18 см PE/RC без клея",
    "admin_guide_title": "Инструкция: Добавление новых соларографий",
    "admin_guide_intro": "Краткая пошаговая инструкция для участников — как аккуратно и полно вносить новые записи.",
    "admin_guide_step1_title": "Создание записи и обязательные поля",
    "admin_guide_step1_b1": "В разделе «Соларографии» нажмите «Новый», чтобы открыть пустую форму.",
    "admin_guide_step1_b2": "Название, местоположение (широта/долгота) и «Дата установки» являются обязательными полями.",
    "admin_guide_step2_title": "Точное указание местоположения",
    "admin_guide_step2_b1": "Нажмите «Выбрать на карте», найдите адрес или поставьте метку прямо на карте и подтвердите позицию.",
    "admin_guide_step2_b2": "Совет по приватности: для частных мест (например, собственного балкона) слегка смещайте метку.",
    "admin_guide_step3_title": "Период экспозиции и статус",
    "admin_guide_step3_b1": "«Дата установки» — день размещения камеры; «Дата открытия» — день её снятия.",
    "admin_guide_step3_b2": "«Дата открытия» не может быть раньше «Даты установки».",
    "admin_guide_step3_b3": "Пока камера ещё экспонируется, оставьте «Дату открытия» пустой — запись будет отображаться как активная.",
    "admin_guide_step4_title": "Загрузка изображений",
    "admin_guide_step4_b1": "Основное изображение (финальный скан), фото места установки (банка на месте) и опционально исходный скан (RAW).",
    "admin_guide_step4_b2": "Разрешённые форматы: JPG, PNG, WebP или TIFF.",
    "admin_guide_step4_b3": "Миниатюра для карты создаётся автоматически при сохранении.",
    "admin_guide_step5_title": "Владелец и детали камеры",
    "admin_guide_step5_b1": "Поле «Owner» должно содержать символ @ (напр. @instagram или name@domain.ch) и подтверждаться клавишей Enter.",
    "admin_guide_step5_b2": "При необходимости добавьте описание камеры (напр. банка), фотобумагу, статус комментария и заметки.",
    "admin_guide_step6_title": "Расчёт солнечных и погодных данных",
    "admin_guide_step6_b1": "Когда локация, «Дата установки» и «Дата открытия» заполнены, нажмите «Рассчитать данные автоматически».",
    "admin_guide_step6_b2": "Дни экспозиции, облачные дни, видимые дуги и макс./мин. высота солнца вычисляются автоматически.",
    "admin_guide_step6_b3": "Затем нажмите «Сохранить» внизу справа, чтобы сохранить вычисленные значения.",
    "admin_guide_warn_title": "На что особенно обратить внимание?",
    "admin_guide_warn_b1": "Загружайте только те изображения, на которые у вас есть права или согласие автора.",
    "admin_guide_warn_b2": "Все данные в поле «Owner» публично видны на карте — не указывайте личные данные, которые не должны быть открытыми.",
    "admin_guide_warn_b3": "С ролью «Участник» (erfasser) вы можете редактировать или удалять только собственные записи.",
    "admin_guide_warn_b4": "После каждого изменения обязательно нажимайте «Сохранить» и проверяйте отображение на карте."
  },
  "es": {
    "admin_tab_countries": "Países",
    "admin_tab_guide": "Guía",
    "admin_tab_analyse": "Análisis cámara",
    "admin_guide_title": "Guía: Registrar nuevas solarigrafías",
    "admin_guide_intro": "Guía rápida paso a paso para colaboradores: cómo registrar nuevas entradas de forma limpia y completa.",
    "admin_guide_step1_title": "Crear nueva entrada y campos obligatorios",
    "admin_guide_step1_b1": "En la sección «Solarigrafías», haz clic en «Nuevo» para abrir un formulario vacío.",
    "admin_guide_step1_b2": "El título, la ubicación (latitud/longitud) y la «Fecha Placed» son campos obligatorios.",
    "admin_guide_step2_title": "Establecer la ubicación con precisión",
    "admin_guide_step2_b1": "Haz clic en «Elegir en el mapa», busca la dirección o coloca el marcador directamente en el mapa y confirma la posición.",
    "admin_guide_step2_b2": "Consejo de privacidad: en lugares privados (p. ej. tu balcón), coloca el marcador ligeramente desplazado.",
    "admin_guide_step3_title": "Período y estado",
    "admin_guide_step3_b1": "«Fecha Placed» = día en que se colocó la lata; «Fecha Opened» = día en que se retiró.",
    "admin_guide_step3_b2": "«Fecha Opened» no puede ser anterior a «Fecha Placed».",
    "admin_guide_step3_b3": "Mientras la lata siga colocada, deja vacía «Fecha Opened»: la entrada aparecerá como activa.",
    "admin_guide_step4_title": "Subir imágenes",
    "admin_guide_step4_b1": "Imagen principal (escaneo final), foto de documentación (lata en el lugar) y escaneo sin procesar (RAW) opcional.",
    "admin_guide_step4_b2": "Formatos permitidos: JPG, PNG, WebP o TIFF.",
    "admin_guide_step4_b3": "Al guardar se genera automáticamente una miniatura de vista previa para el mapa.",
    "admin_guide_step5_title": "Propietario y detalles de la cámara",
    "admin_guide_step5_b1": "El campo Owner debe contener una @ (p. ej. @instagram o nombre@dominio.ch) y confirmarse con Enter.",
    "admin_guide_step5_b2": "Completa la cámara (p. ej. lata), el papel fotográfico, el estado de comentario y las notas según sea necesario.",
    "admin_guide_step6_title": "Calcular datos solares y meteorológicos",
    "admin_guide_step6_b1": "Una vez completados la ubicación, «Fecha Placed» y «Fecha Opened», haz clic en «Calcular datos automáticamente».",
    "admin_guide_step6_b2": "Los días de exposición, días nublados, arcos visibles y la altura solar máx./mín. se calculan automáticamente.",
    "admin_guide_step6_b3": "Después haz clic en «Guardar» abajo a la derecha para conservar los valores.",
    "admin_guide_warn_title": "¿Qué tener especialmente en cuenta?",
    "admin_guide_warn_b1": "Sube únicamente imágenes de las que poseas los derechos o cuentes con permiso.",
    "admin_guide_warn_b2": "Todo lo que escribas en «Owner» es visible públicamente en el mapa: no introduzcas datos privados.",
    "admin_guide_warn_b3": "Con el rol «Colaborador» (erfasser) solo puedes editar o eliminar tus propias entradas.",
    "admin_guide_warn_b4": "Después de cada cambio, haz clic en «Guardar» y comprueba brevemente cómo se ve en el mapa."
  }
};
const supportedLangs = ["de", "en", "fr", "it", "uk", "ru", "es"];

async function fetchAdminTranslationsData() {
  if (!APP_CONFIG.SUPABASE_URL || !APP_CONFIG.SUPABASE_ANON_KEY) return;
  try {
    const apiUrl = `${APP_CONFIG.SUPABASE_URL}/rest/v1/translations?select=*`;
    const headers = {
      apikey: APP_CONFIG.SUPABASE_ANON_KEY,
      Authorization: "Bearer " + APP_CONFIG.SUPABASE_ANON_KEY,
      "Content-Type": "application/json",
    };
    const res = await fetch(apiUrl, { headers, cache: "no-store" });
    if (!res.ok) throw new Error("HTTP error " + res.status);
    const data = await res.json();
    if (data && data.length > 0) {
      const transObj = {};
      supportedLangs.forEach((l) => {
        transObj[l] = { ...(window.adminTranslations[l] || {}) };
      });
      data.forEach((row) => {
        if (row.key) {
          supportedLangs.forEach((l) => {
            if (row[l]) transObj[l][row.key] = row[l];
          });
        }
      });
      window.adminTranslations = transObj;
    }
  } catch (err) {
    console.error("Translations API fehlgeschlagen:", err);
  }
}

function applyAdminTranslations() {
  const browserLang = (navigator.language || navigator.userLanguage || "en")
    .substring(0, 2)
    .toLowerCase();
  const savedLang = localStorage.getItem("app_lang");
  let currentLang = supportedLangs.includes(savedLang)
    ? savedLang
    : supportedLangs.includes(browserLang)
      ? browserLang
      : "de";

  const dict =
    window.adminTranslations[currentLang] || window.adminTranslations["de"];
  if (!dict) return;

  // Apply to text content
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      const badge = el.querySelector(".badge");
      if (badge) {
        const badgeClone = badge.cloneNode(true);
        el.innerText = dict[key] + " ";
        el.appendChild(badgeClone);
      } else {
        el.innerText = dict[key];
      }
    }
  });

  // Apply to placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });

  // Apply to map input placeholder manually due to how it might be structured
  const mapSearchInput = document.getElementById("admin-map-search");
  if (mapSearchInput && dict["admin_map_placeholder"]) {
    mapSearchInput.placeholder = dict["admin_map_placeholder"];
  }

  if (adminLangSelect && adminLangSelect.value !== currentLang) {
    adminLangSelect.value = currentLang;
  }
  document.documentElement.lang = currentLang;
  if (typeof syncAnalyseLang === "function") syncAnalyseLang(currentLang);
}

if (adminLangSelect) {
  adminLangSelect.addEventListener("change", () => {
    const nextLang = adminLangSelect.value;
    if (supportedLangs.includes(nextLang)) {
      localStorage.setItem("app_lang", nextLang);
      applyAdminTranslations();
    }
  });
}

function tr(key, fallback) {
  const v = getTranslation(key);
  return v === key ? fallback : v;
}

function getTranslation(key) {
  const browserLang = (navigator.language || navigator.userLanguage || "en")
    .substring(0, 2)
    .toLowerCase();
  const savedLang = localStorage.getItem("app_lang");
  let currentLang = supportedLangs.includes(savedLang)
    ? savedLang
    : supportedLangs.includes(browserLang)
      ? browserLang
      : "de";
  const dict =
    window.adminTranslations[currentLang] || window.adminTranslations["de"];
  return dict && dict[key] ? dict[key] : key;
}

// ----------------------------------------------------
// UI Update Logik
let currentUserEmail = null;
let currentUserRole = null;
let updateUIRunId = 0;

async function updateUI(session) {
  const runId = ++updateUIRunId;

  loadingContainer.classList.remove("hidden");
  loginContainer.classList.add("hidden");
  dashboardContainer.classList.add("hidden");
  document.getElementById("auth-card").classList.remove("hidden");

  await fetchAdminTranslationsData();
  if (runId !== updateUIRunId) return;
  applyAdminTranslations();

  if (session && session.user) {
    currentUserEmail = session.user.email;

    try {
      const { data, error } = await supabaseClient
        .from("admins")
        .select("rolle")
        .eq("email", currentUserEmail)
        .single();

      if (runId !== updateUIRunId) return;

      if (error || !data) {
        throw new Error("Kein Zugriff: Benutzer nicht berechtigt.");
      }

      currentUserRole = data.rolle; // 'superadmin' oder 'erfasser'

      // Permissions für Tabs
      const mobileBtnTranslations = document.getElementById(
        "mobile-btn-translations",
      );
      const mobileBtnUsers = document.getElementById("mobile-btn-users");
      const mobileBtnCountries = document.getElementById(
        "mobile-btn-countries",
      );
      if (currentUserRole === "erfasser") {
        tabBtnTranslations.classList.add("hidden");
        tabBtnUsers.classList.add("hidden");
        if (tabBtnCountries) tabBtnCountries.classList.add("hidden");
        if (mobileBtnTranslations) mobileBtnTranslations.classList.add("hidden");
        if (mobileBtnUsers) mobileBtnUsers.classList.add("hidden");
        if (mobileBtnCountries) mobileBtnCountries.classList.add("hidden");
      } else {
        tabBtnTranslations.classList.remove("hidden");
        tabBtnUsers.classList.remove("hidden");
        if (tabBtnCountries) tabBtnCountries.classList.remove("hidden");
        if (mobileBtnTranslations)
          mobileBtnTranslations.classList.remove("hidden");
        if (mobileBtnUsers) mobileBtnUsers.classList.remove("hidden");
        if (mobileBtnCountries) mobileBtnCountries.classList.remove("hidden");
      }

      loadingContainer.classList.add("hidden");
      document.getElementById("auth-card").classList.add("hidden");
      dashboardContainer.classList.remove("hidden");
      userEmailSpan.textContent = `${currentUserEmail} (${currentUserRole})`;
      loadSolargrafien();
    } catch (err) {
      if (runId !== updateUIRunId) return;
      console.error("Rollen-Check fehlgeschlagen:", err.message);
      alert(err.message);
      await supabaseClient.auth.signOut();

      currentUserEmail = null;
      currentUserRole = null;
      loadingContainer.classList.add("hidden");
      dashboardContainer.classList.add("hidden");
      document.getElementById("auth-card").classList.remove("hidden");
      loginContainer.classList.remove("hidden");
      userEmailSpan.textContent = "";
    }
  } else {
    // User ist NICHT eingeloggt
    currentUserEmail = null;
    currentUserRole = null;
    loadingContainer.classList.add("hidden");
    dashboardContainer.classList.add("hidden");
    document.getElementById("auth-card").classList.remove("hidden");
    loginContainer.classList.remove("hidden");
    userEmailSpan.textContent = "";
  }
}

// Event Listener
btnLogin.addEventListener("click", async () => {
  try {
    const { data, error } = await supabaseClient.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + window.location.pathname,
      },
    });
    if (error) throw error;
  } catch (error) {
    console.error("Fehler beim Login:", error.message);
    alert("Fehler beim Login: " + error.message);
  }
});

btnLogout.addEventListener("click", async () => {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
  } catch (error) {
    console.error("Fehler beim Logout:", error.message);
    alert("Fehler beim Logout: " + error.message);
  }
});

// Initialer Status Check & Auth State Listener
async function initAuth() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then((registrations) => {
      registrations.forEach((reg) => reg.update());
    });
  }

  // 1. Initialen Session-Status abfragen
  let session = null;
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) {
      console.error("Fehler beim Abrufen der Session:", error.message);
    } else if (data) {
      session = data.session;
    }
  } catch (err) {
    console.error("Unerwarteter Fehler beim Session-Check:", err);
  }
  await updateUI(session);

  // 2. Auf Änderungen lauschen (Login/Logout in anderen Tabs etc.)
  supabaseClient.auth.onAuthStateChange((event, newSession) => {
    console.log("Auth Event:", event);
    if (event === "INITIAL_SESSION") return;
    setTimeout(() => {
      updateUI(newSession);
    }, 0);
  });
}

// Start
document.addEventListener("DOMContentLoaded", initAuth);

// DOM Elemente (Tabs)

// DOM Elemente CRUD

// DOM Elemente CRUD
const searchInput = document.getElementById("searchInput");
const searchTranslationsInput = document.getElementById(
  "searchTranslationsInput",
);
const searchUsersInput = document.getElementById("searchUsersInput");
const solargrafienList = document.getElementById("solargrafien-list");

const solargrafieForm = document.getElementById("solargrafie-form");
const statusMessage = document.getElementById("status-message");
const btnNew = document.getElementById("btn-new");
const btnRefresh = document.getElementById("btn-refresh");
const btnCancel = document.getElementById("btn-cancel");
const btnSubmit = document.getElementById("btn-submit");
const formTitle = document.getElementById("form-title");

// Globale Daten
let alleSolargrafien = [];

// Bild URL auflösen (wie im Haupt-Frontend)
function resolveImageUrl(val) {
  if (!val) return "";
  val = String(val).trim();

  const localBase =
    typeof APP_CONFIG !== "undefined" && APP_CONFIG.localImageFolder
      ? APP_CONFIG.localImageFolder
      : "./Bilder/";

  if (
    !val.startsWith("http://") &&
    !val.startsWith("https://") &&
    !val.startsWith("data:")
  ) {
    return localBase + val;
  }

  return val;
}

// Hilfsfunktion: Nachrichten anzeigen
function showMessage(msg, isError = false) {
  statusMessage.textContent = msg;
  statusMessage.className = "message-box";
  statusMessage.classList.add(isError ? "error" : "success");
  statusMessage.style.display = "block";

  // Nach 5 Sekunden ausblenden
  setTimeout(() => {
    statusMessage.style.display = "none";
    statusMessage.className = "message-box";
  }, 5000);
}

// 1. READ: Daten laden und rendern
async function loadSolargrafien() {
  solargrafienList.innerHTML = "<p>Lade Daten...</p>";
  try {
    const { data, error } = await supabaseClient
      .from("solargrafien")
      .select("*")
      .order("placed", { ascending: false });

    if (error) throw error;

    alleSolargrafien = data;
    renderList(data);
    updateFilterBadges(data);
  } catch (error) {
    console.error("Fehler beim Laden:", error.message);
    solargrafienList.innerHTML = `<p style="color: #ef4444;">Fehler: ${escapeHtml(error.message)}</p>`;
  }
}

function updateFilterBadges(data) {
  let countAll = 0;
  let countActive = 0;
  let countCalculated = 0;
  let countDraft = 0;

  data.forEach((item) => {
    countAll++;

    const hasPlaced = item.placed && item.placed.trim() !== "";
    const hasOpened = item.opened && item.opened.trim() !== "";
    const hasBerechnung =
      item.tage_belichtung !== null &&
      item.tage_belichtung !== undefined &&
      item.tage_belichtung !== "";

    if (hasPlaced && !hasOpened) {
      countActive++;
    }

    if (hasBerechnung) {
      countCalculated++;
    } else {
      countDraft++;
    }
  });

  const chips = document.querySelectorAll(".filter-chip");
  chips.forEach((chip) => {
    const i18nKey = chip.getAttribute("data-i18n");
    const badge = chip.querySelector(".badge");
    if (badge) {
      if (i18nKey === "admin_filter_active") {
        badge.textContent = countActive;
      } else if (i18nKey === "admin_filter_calculated") {
        badge.textContent = countCalculated;
      } else if (i18nKey === "admin_filter_draft") {
        badge.textContent = countDraft;
      } else {
        badge.textContent = countAll;
      }
    }
  });
}

// Hilfsfunktion: Liste rendern
function renderList(data) {
  if (!data || data.length === 0) {
    solargrafienList.innerHTML = "<p>Keine Einträge gefunden.</p>";
    return;
  }

  solargrafienList.innerHTML = "";
  data.forEach((item) => {
    const div = document.createElement("div");
    div.className = "list-item";

    // Add data attributes for searching and filtering
    div.dataset.titel = (item.titel || "").toLowerCase();
    div.dataset.owner = (item.email || "").toLowerCase();

    // Filter conditions
    const hasPlaced = item.placed && item.placed.trim() !== "";
    const hasOpened = item.opened && item.opened.trim() !== "";
    const hasBerechnung =
      item.tage_belichtung !== null &&
      item.tage_belichtung !== undefined &&
      item.tage_belichtung !== "";

    div.dataset.isAktiv = hasPlaced && !hasOpened ? "true" : "false";
    div.dataset.isBerechnet = hasBerechnung ? "true" : "false";
    div.dataset.isEntwurf = !hasBerechnung ? "true" : "false";

    // Fallback für undefinierte Werte
    const placedDate = item.placed ? item.placed : "Unbekannt";
    const title = item.titel ? item.titel : "Ohne Titel";

    // Thumbnail Fallback
    const primaryImg = item.bild_thumbnail
      ? item.bild_thumbnail
      : item.bild_haupt
        ? item.bild_haupt
        : item.bild_url;
    const imgUrl = primaryImg
      ? escapeHtml(resolveImageUrl(primaryImg))
      : 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="%23bec8d2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>';

    // Berechtigungen prüfen: Superadmin darf alles, Erfasser nur eigene
    let disableActions = false;
    if (currentUserRole === "erfasser" && item.email !== currentUserEmail) {
      disableActions = true;
    }

    const disabledAttr = disableActions ? 'disabled="disabled"' : "";

    // Temporärer Status
    const statusText = item.opened ? "Geborgen" : "Aktiv";
    const statusColor = item.opened
      ? "rgba(255, 255, 255, 0.15)"
      : "rgba(14, 165, 233, 0.2)";
    const statusTextColor = item.opened
      ? "var(--color-text-main)"
      : "var(--color-tertiary)";

    // Visuelle ID
    let visualId = item.externe_id
      ? item.externe_id
      : item.id
        ? item.id.toString().substring(0, 8)
        : "";

    div.innerHTML = `
      <img src="${imgUrl}" alt="Thumbnail" class="list-item-thumb" loading="lazy">
      <div class="list-item-content">
        <div class="list-item-title">${escapeHtml(title)}</div>
        <div class="list-item-sub">${escapeHtml(visualId)}</div>
        <div style="margin-top: 4px;">
            <span class="badge" style="background: ${statusColor}; color: ${statusTextColor}; border: 1px solid ${statusColor.replace("0.2", "0.3")};">${escapeHtml(statusText)}</span>
        </div>
      </div>
      <div class="list-item-actions" style="display: flex; gap: 8px;">
        <button class="btn btn-small btn-edit" data-id="${escapeHtml(item.id)}" ${disabledAttr} style="padding: 4px 8px; font-size: 0.75rem;">${escapeHtml(tr("admin_btn_edit", "Bearbeiten"))}</button>
        <button class="btn btn-small btn-delete" data-id="${escapeHtml(item.id)}" ${disabledAttr} style="padding: 4px 8px; font-size: 0.75rem; background: rgba(239, 68, 68, 0.2); border: 1px solid rgba(239, 68, 68, 0.4); color: #f87171;" title="Löschen">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </button>
      </div>
    `;
    solargrafienList.appendChild(div);
  });

  // Event Listener für Edit/Delete Buttons hinzufügen
  document.querySelectorAll(".btn-edit").forEach((btn) => {
    btn.addEventListener("click", (e) =>
      loadFormForEdit(e.currentTarget.dataset.id),
    );
  });

  document.querySelectorAll(".btn-delete").forEach((btn) => {
    btn.addEventListener("click", (e) =>
      deleteSolargrafie(e.currentTarget.dataset.id),
    );
  });
}

// Hilfsfunktion XSS Schutz
function escapeHtml(unsafe) {
  if (!unsafe) return "";
  return unsafe
    .toString()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 2. LOAD: Formular für Edit füllen
function loadFormForEdit(id) {
  const item = alleSolargrafien.find((s) => s.id == id);
  if (!item) return;

  // Felder füllen
  document.getElementById("edit-id").value = item.id;
  document.getElementById("titel").value = item.titel || "";
  document.getElementById("zeitstempel").value = item.zeitstempel || "";
  document.getElementById("google_fotos_url").value =
    item.google_fotos_url || "";
  document.getElementById("externe_id").value = item.externe_id || "";
  document.getElementById("tage_belichtung").value =
    item.tage_belichtung !== null && item.tage_belichtung !== undefined
      ? item.tage_belichtung
      : "";
  document.getElementById("tage_verdeckt").value =
    item.tage_verdeckt !== null && item.tage_verdeckt !== undefined
      ? item.tage_verdeckt
      : "";
  document.getElementById("sichtbare_boegen").value =
    item.sichtbare_boegen !== null && item.sichtbare_boegen !== undefined
      ? item.sichtbare_boegen
      : "";
  document.getElementById("sonnenhoehe_max").value =
    item.sonnenhoehe_max !== null && item.sonnenhoehe_max !== undefined
      ? item.sonnenhoehe_max
      : "";
  document.getElementById("sonnenhoehe_min").value =
    item.sonnenhoehe_min !== null && item.sonnenhoehe_min !== undefined
      ? item.sonnenhoehe_min
      : "";

  document.getElementById("email").value = item.email || "";
  // E-Mail Logik Superadmin
  if (currentUserRole === "superadmin") {
    document.getElementById("email").removeAttribute("readonly");
  } else {
    document.getElementById("email").setAttribute("readonly", true);
  }
  document.getElementById("owner").value = item.owner || "";
  try {
    ownerTags = item.owner ? JSON.parse(item.owner) : [];
    if (!Array.isArray(ownerTags)) ownerTags = [item.owner];
  } catch (e) {
    ownerTags = item.owner ? [item.owner] : [];
  }
  updateOwnerHidden();
  renderTags();
  document.getElementById("lat").value = item.lat ?? "";
  document.getElementById("lng").value = item.lng ?? "";
  document.getElementById("placed").value = item.placed || "";
  document.getElementById("opened").value = item.opened || "";
  document.getElementById("kamera").value = item.kamera || "";
  document.getElementById("fotopapier").value = item.fotopapier || "";
  // Bilder und Vorschauen laden
  const handlePreview = (imgUrl, previewId, containerId) => {
    if (imgUrl) {
      document.getElementById(previewId).src = escapeHtml(
        resolveImageUrl(imgUrl),
      );
      document.getElementById(containerId).classList.remove("hidden");
    } else {
      document.getElementById(previewId).src = "";
      document.getElementById(containerId).classList.add("hidden");
    }
  };
  handlePreview(item.bild_haupt, "preview-haupt", "preview-container-haupt");
  handlePreview(item.bild_doku, "preview-doku", "preview-container-doku");
  handlePreview(item.bild_raw, "preview-raw", "preview-container-raw");
  document.getElementById("comment_status").value =
    item.comment_status || "open";
  // The database column is named 'status', mapping it to the 'notizen' form field
  document.getElementById("notizen").value = item.status || "";

  // UI anpassen
  formTitle.setAttribute("data-i18n", "admin_form_title_edit");
  formTitle.textContent = getTranslation("admin_form_title_edit");
  btnSubmit.textContent = "Aktualisieren";
  btnCancel.classList.remove("hidden");

  // Zum Formular scrollen
  formTitle.scrollIntoView({ behavior: "smooth" });

  // Für Mobile: Detailansicht einblenden
  document
    .getElementById("tab-solargrafien")
    .classList.add("mobile-form-active");
}

// Formular leeren (Neuer Eintrag)
function resetForm() {
  solargrafieForm.reset();
  document.getElementById("edit-id").value = "";
  // E-Mail Logik Superadmin
  if (currentUserRole === "superadmin") {
    document.getElementById("email").removeAttribute("readonly");
    document.getElementById("email").value = currentUserEmail;
  } else {
    document.getElementById("email").setAttribute("readonly", true);
    document.getElementById("email").value = currentUserEmail;
  }
  document.getElementById("zeitstempel").value = "";
  ownerTags = [];
  updateOwnerHidden();
  renderTags();
  ownerInput.value = "";
  document.getElementById("preview-container-haupt").classList.add("hidden");
  document.getElementById("preview-container-doku").classList.add("hidden");
  document.getElementById("preview-container-raw").classList.add("hidden");
  document.getElementById("preview-haupt").src = "";
  document.getElementById("preview-doku").src = "";
  document.getElementById("preview-raw").src = "";
  document.getElementById("tage_belichtung").value = "";
  document.getElementById("tage_verdeckt").value = "";
  document.getElementById("sichtbare_boegen").value = "";
  document.getElementById("sonnenhoehe_max").value = "";
  document.getElementById("sonnenhoehe_min").value = "";

  // UI anpassen
  formTitle.setAttribute("data-i18n", "admin_form_title_new");
  formTitle.textContent = getTranslation("admin_form_title_new");
  btnSubmit.textContent = "Speichern";
  btnCancel.classList.add("hidden");

  // Für Mobile: Detailansicht einblenden
  document
    .getElementById("tab-solargrafien")
    .classList.add("mobile-form-active");
}

btnNew.addEventListener("click", resetForm);
btnRefresh.addEventListener("click", loadSolargrafien);

btnCancel.addEventListener("click", resetForm);

// 3. Client-seitige Bildverkleinerung
const resizeImage = (file, targetMaxSize = 1600) => {
  return new Promise((resolve, reject) => {
    if (
      !["image/jpeg", "image/png", "image/webp", "image/tiff"].includes(
        file.type,
      ) &&
      !file.name.toLowerCase().endsWith(".tif") &&
      !file.name.toLowerCase().endsWith(".tiff")
    ) {
      alert("Bitte nur JPG, PNG, WebP oder TIFF verwenden.");
      reject(new Error("Ungültiges Dateiformat."));
      return;
    }

    const isTiff =
      file.type === "image/tiff" ||
      file.name.toLowerCase().endsWith(".tif") ||
      file.name.toLowerCase().endsWith(".tiff");

    if (isTiff) {
      if (typeof UTIF === "undefined") {
        reject(new Error("UTIF.js ist nicht geladen."));
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const buffer = e.target.result;
          const ifds = UTIF.decode(buffer);
          if (!ifds || ifds.length === 0) {
            throw new Error("Konnte TIFF nicht dekodieren.");
          }
          const ifd = ifds[0];
          UTIF.decodeImage(buffer, ifd);
          const rgba = UTIF.toRGBA8(ifd);

          let width = ifd.width;
          let height = ifd.height;

          const MAX_SIZE = targetMaxSize;
          let newWidth = width;
          let newHeight = height;
          if (width > height) {
            if (width > MAX_SIZE) {
              newHeight *= MAX_SIZE / width;
              newWidth = MAX_SIZE;
            }
          } else {
            if (height > MAX_SIZE) {
              newWidth *= MAX_SIZE / height;
              newHeight = MAX_SIZE;
            }
          }

          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          const imageData = new ImageData(
            new Uint8ClampedArray(rgba.buffer),
            width,
            height,
          );
          ctx.putImageData(imageData, 0, 0);

          const resizedCanvas = document.createElement("canvas");
          resizedCanvas.width = newWidth;
          resizedCanvas.height = newHeight;
          const resizedCtx = resizedCanvas.getContext("2d");
          resizedCtx.drawImage(canvas, 0, 0, newWidth, newHeight);

          resizedCanvas.toBlob(
            (blob) => {
              if (blob) {
                const newFile = new File(
                  [blob],
                  file.name.replace(/\.tiff?$/i, ".webp"),
                  {
                    type: "image/webp",
                  },
                );
                resolve(newFile);
              } else {
                reject(new Error("Fehler bei der Bildkonvertierung."));
              }
            },
            "image/webp",
            0.8,
          );
        } catch (err) {
          console.error("Fehler beim Dekodieren des TIFFs:", err);
          reject(err);
        }
      };
      reader.onerror = (err) => reject(err);
      reader.readAsArrayBuffer(file);
    } else {
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        URL.revokeObjectURL(url);
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        const MAX_SIZE = targetMaxSize;
        if (width > height) {
          if (width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const webpName = file.name.replace(/\.[^.]+$/, "") + ".webp";
              const newFile = new File([blob], webpName, {
                type: "image/webp",
              });
              resolve(newFile);
            } else {
              reject(new Error("Canvas toBlob failed."));
            }
          },
          "image/webp",
          0.8,
        );
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(url);
        reject(err);
      };
      img.src = url;
    }
  });
};

// --- Owner Tags Logic ---
let ownerTags = [];
const ownerInput = document.getElementById("owner-input");
const ownerHidden = document.getElementById("owner");
const tagsContainer = document.getElementById("tags-container");

function renderTags() {
  document.querySelectorAll(".tag").forEach((e) => e.remove());

  ownerTags.forEach((tag, index) => {
    const tagEl = document.createElement("span");
    tagEl.className = "tag";
    tagEl.innerText = tag;

    const closeEl = document.createElement("span");
    closeEl.className = "tag-close";
    closeEl.innerText = "×";
    closeEl.onclick = () => {
      ownerTags.splice(index, 1);
      updateOwnerHidden();
      renderTags();
    };

    tagEl.appendChild(closeEl);
    tagsContainer.insertBefore(tagEl, ownerInput);
  });
}

function updateOwnerHidden() {
  if (ownerTags.length === 0) {
    ownerHidden.value = "";
  } else {
    ownerHidden.value = JSON.stringify(ownerTags);
  }
}

ownerInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === ",") {
    e.preventDefault();
    const val = ownerInput.value.trim();
    if (val) {
      if (val.includes("@")) {
        if (!ownerTags.includes(val)) {
          ownerTags.push(val);
          updateOwnerHidden();
          renderTags();
        }
        ownerInput.value = "";
      } else {
        alert("Owner muss ein @ enthalten (@name oder email@domain.ch).");
      }
    }
  }
});
// --- End Owner Tags Logic ---

// --- Berechnungs Logik ---
function parseDateStr(dateStr) {
  if (!dateStr) return null;
  const parts = dateStr.split(".");
  if (parts.length === 3) {
    return new Date(parts[2], parts[1] - 1, parts[0]);
  }
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  return d;
}

function getSunAltitude(date, lat) {
  if (!date || isNaN(date.getTime()) || lat == null) return null;
  const PI = Math.PI,
    sin = Math.sin,
    asin = Math.asin;
  const d = date.getTime() / 86400000 - 10957.5;
  const g = (357.529 + 0.98560028 * d) % 360;
  const gRad = (g * PI) / 180;
  const q = 280.459 + 0.98564736 * d;
  const l = (q + 1.915 * sin(gRad) + 0.02 * sin(2 * gRad)) % 360;
  const lRad = (l * PI) / 180;
  const e = 23.439 - 0.00000036 * d;
  const eRad = (e * PI) / 180;
  const decRad = asin(sin(eRad) * sin(lRad));
  const dec = (decRad * 180) / PI;
  return 90 - lat + dec;
}

async function getCloudyDays(lat, lng, startStr, endStr) {
  if (!lat || !lng || !startStr || !endStr) return 0;
  try {
    const s = parseDateStr(startStr);
    const e = parseDateStr(endStr);
    if (!s || !e || isNaN(s) || isNaN(e)) return 0;
    const start = s.toISOString().split("T")[0];
    const end = e.toISOString().split("T")[0];
    const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat}&longitude=${lng}&start_date=${start}&end_date=${end}&daily=sunshine_duration&timezone=auto`;
    const res = await fetch(url);
    const data = await res.json();
    let cloudyDays = 0;
    if (data.daily && data.daily.sunshine_duration) {
      for (const dur of data.daily.sunshine_duration) {
        if (dur === null || dur < 3 * 3600) cloudyDays++;
      }
    }
    return cloudyDays;
  } catch (e) {
    console.error("Weather API error", e);
    return 0;
  }
}

document.getElementById("btn-calc").addEventListener("click", async () => {
  const btn = document.getElementById("btn-calc");
  btn.disabled = true;
  btn.textContent = "Berechnet...";

  try {
    const latVal = document.getElementById("lat").value;
    const lngVal = document.getElementById("lng").value;
    const placedVal = document.getElementById("placed").value;
    const openedVal = document.getElementById("opened").value;

    const lat = latVal === "" ? null : parseFloat(latVal);
    const lng = lngVal === "" ? null : parseFloat(lngVal);

    let tage_belichtung = null;
    let tage_verdeckt = null;
    let sichtbare_boegen = null;
    let sonnenhoehe_max = null;
    let sonnenhoehe_min = null;

    if (placedVal && openedVal) {
      const startD = parseDateStr(placedVal);
      const endD = parseDateStr(openedVal);
      if (startD && endD) {
        tage_belichtung = Math.round((endD - startD) / (1000 * 60 * 60 * 24));
      }
    }

    if (lat !== null) {
      if (placedVal) {
        const maxD = parseDateStr(placedVal);
        if (maxD) {
          sonnenhoehe_max = getSunAltitude(maxD, lat);
          if (sonnenhoehe_max !== null)
            sonnenhoehe_max = parseFloat(sonnenhoehe_max.toFixed(2));
        }
      }
      if (openedVal) {
        const minD = parseDateStr(openedVal);
        if (minD) {
          sonnenhoehe_min = getSunAltitude(minD, lat);
          if (sonnenhoehe_min !== null)
            sonnenhoehe_min = parseFloat(sonnenhoehe_min.toFixed(2));
        }
      }

      if (placedVal && openedVal && lng !== null) {
        tage_verdeckt = await getCloudyDays(lat, lng, placedVal, openedVal);
        if (tage_belichtung !== null) {
          sichtbare_boegen = Math.max(0, tage_belichtung - tage_verdeckt);
        }
      }
    }

    document.getElementById("tage_belichtung").value =
      tage_belichtung !== null ? tage_belichtung : "";
    document.getElementById("tage_verdeckt").value =
      tage_verdeckt !== null ? tage_verdeckt : "";
    document.getElementById("sichtbare_boegen").value =
      sichtbare_boegen !== null ? sichtbare_boegen : "";
    document.getElementById("sonnenhoehe_max").value =
      sonnenhoehe_max !== null ? sonnenhoehe_max : "";
    document.getElementById("sonnenhoehe_min").value =
      sonnenhoehe_min !== null ? sonnenhoehe_min : "";

    showMessage("Berechnung abgeschlossen.");
  } catch (e) {
    console.error(e);
    showMessage("Fehler bei der Berechnung.", true);
  } finally {
    btn.disabled = false;
    btn.textContent = "Werte berechnen";
  }
});
// --- End Berechnungs Logik ---

// 3. CREATE / UPDATE: Formular absenden
solargrafieForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Werte auslesen
  const id = document.getElementById("edit-id").value;

  // Hilfsfunktion: Leere Strings zu null machen
  const getValue = (id) => {
    const val = document.getElementById(id).value.trim();
    return val === "" ? null : val;
  };

  const latVal = document.getElementById("lat").value;
  const lngVal = document.getElementById("lng").value;

  // Datensatz zusammenbauen
  // Bild-Upload Logik
  btnSubmit.disabled = true;
  btnSubmit.textContent = "Lädt hoch...";

  const generateAndUploadThumbnail = async (fileOrUrl) => {
    if (!fileOrUrl) return null;
    let file = null;
    let originalName = "thumbnail";
    if (typeof fileOrUrl === "string") {
      try {
        const response = await fetch(fileOrUrl);
        const blob = await response.blob();
        originalName = fileOrUrl.split("/").pop().split("?")[0] || "thumbnail";
        file = new File([blob], originalName, { type: blob.type });
      } catch (e) {
        console.warn("Could not fetch image for thumbnail:", e);
        return null;
      }
    } else {
      file = fileOrUrl;
      originalName = file.name;
    }

    try {
      const resizedFile = await resizeImage(file, 200);
      const cleanFileName = originalName.replace(/[^a-zA-Z0-9.]/g, "");
      const fileName = `thumbnails/${Date.now()}_${cleanFileName.split(".")[0]}.webp`;
      const { data, error } = await supabaseClient.storage
        .from("solargrafien-bilder")
        .upload(fileName, resizedFile, { contentType: "image/webp" });

      if (error) throw error;
      const {
        data: { publicUrl },
      } = supabaseClient.storage
        .from("solargrafien-bilder")
        .getPublicUrl(fileName);
      return publicUrl;
    } catch (err) {
      console.error("Thumbnail generation error:", err);
      return null;
    }
  };

  const MAX_UPLOAD_BYTES = 30 * 1024 * 1024; // 30 MB Sicherheitslimit
  const ALLOWED_IMAGE_TYPES = new Set([
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/tiff",
  ]);

  const uploadImage = async (fileInputId, folder) => {
    const fileInput = document.getElementById(fileInputId);
    if (fileInput.files.length === 0) return null;
    let file = fileInput.files[0];

    const isTiffExt = /\.tiff?$/i.test(file.name || "");
    if (!ALLOWED_IMAGE_TYPES.has(file.type) && !isTiffExt) {
      throw new Error(
        `Nicht unterstütztes Dateiformat (${file.type || file.name}). Erlaubt: JPG, PNG, WebP, TIFF.`,
      );
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      throw new Error("Datei zu groß (maximal 30 MB erlaubt).");
    }

    const originalName = file.name || "upload.webp";
    const lastDot = originalName.lastIndexOf(".");
    const baseRaw = lastDot > 0 ? originalName.slice(0, lastDot) : originalName;
    const cleanBase =
      baseRaw.replace(/[^a-zA-Z0-9_-]/g, "_").replace(/_+/g, "_").slice(0, 80) ||
      "image";

    const isResizedField =
      fileInputId === "bild_haupt" ||
      fileInputId === "bild_doku" ||
      fileInputId === "bild_raw";

    if (isResizedField) {
      file = await resizeImage(file);
    }

    let extension = "webp";
    if (!isResizedField && file.type !== "image/webp") {
      const extFromName =
        lastDot > 0
          ? originalName.slice(lastDot + 1).toLowerCase().replace(/[^a-z0-9]/g, "")
          : "";
      extension = extFromName || "webp";
    }

    const fileName = `${folder}/${Date.now()}_${cleanBase}.${extension}`;
    const { data, error } = await supabaseClient.storage
      .from("solargrafien-bilder")
      .upload(fileName, file, { contentType: file.type });

    if (error) throw error;
    const {
      data: { publicUrl },
    } = supabaseClient.storage
      .from("solargrafien-bilder")
      .getPublicUrl(fileName);
    return publicUrl;
  };

  try {
    const urlHaupt = await uploadImage("bild_haupt", "haupt");
    const urlDoku = await uploadImage("bild_doku", "doku");
    const urlRaw = await uploadImage("bild_raw", "raw");

    let thumbnailSource = null;
    if (document.getElementById("bild_haupt").files.length > 0) {
      thumbnailSource = document.getElementById("bild_haupt").files[0];
    } else if (document.getElementById("bild_doku").files.length > 0) {
      thumbnailSource = document.getElementById("bild_doku").files[0];
    } else {
      // If updating and no new file, try to get existing from the record
      const currentItem = alleSolargrafien.find((s) => s.id == id);
      if (currentItem) {
        if (!currentItem.bild_thumbnail) {
          thumbnailSource =
            currentItem.bild_haupt || currentItem.bild_doku || null;
        }
      }
    }

    let urlThumbnail = null;
    if (thumbnailSource) {
      urlThumbnail = await generateAndUploadThumbnail(thumbnailSource);
    }

    const record = {
      titel: getValue("titel"),
      lat: latVal === "" ? null : parseFloat(latVal),
      lng: lngVal === "" ? null : parseFloat(lngVal),
      placed: getValue("placed"),
      opened: getValue("opened") || null,
      kamera: getValue("kamera"),
      ...(urlHaupt ? { bild_haupt: urlHaupt } : {}),
      ...(urlDoku ? { bild_doku: urlDoku } : {}),
      ...(urlRaw ? { bild_raw: urlRaw } : {}),
      ...(urlThumbnail ? { bild_thumbnail: urlThumbnail } : {}),
      fotopapier: getValue("fotopapier"),

      google_fotos_url: getValue("google_fotos_url"),
      externe_id: getValue("externe_id"),
      email: getValue("email"),
      owner: getValue("owner"),
      comment_status: document.getElementById("comment_status").value,
      tage_belichtung:
        getValue("tage_belichtung") === null
          ? null
          : parseInt(getValue("tage_belichtung")),
      tage_verdeckt:
        getValue("tage_verdeckt") === null
          ? null
          : parseInt(getValue("tage_verdeckt")),
      sichtbare_boegen:
        getValue("sichtbare_boegen") === null
          ? null
          : parseInt(getValue("sichtbare_boegen")),
      sonnenhoehe_max:
        getValue("sonnenhoehe_max") === null
          ? null
          : parseFloat(getValue("sonnenhoehe_max")),
      sonnenhoehe_min:
        getValue("sonnenhoehe_min") === null
          ? null
          : parseFloat(getValue("sonnenhoehe_min")),
    };

    const notizenVal = getValue("notizen");
    record.status = notizenVal;

    // Database save logic was here but moved inside the upload try block

    // Disable Button während des Speicherns
    btnSubmit.disabled = true;
    btnSubmit.textContent = "Speichert...";

    if (id) {
      // UPDATE
      const { error } = await supabaseClient
        .from("solargrafien")
        .update(record)
        .eq("id", id);

      if (error) throw error;
      showMessage("Eintrag erfolgreich aktualisiert!");
    } else {
      // CREATE
      // Beim Erstellen die E-Mail des aktuellen Users erzwingen
      record.email = currentUserEmail;

      const { error } = await supabaseClient
        .from("solargrafien")
        .insert([record]);

      if (error) throw error;
      showMessage("Neuer Eintrag erfolgreich gespeichert!");
    }

    resetForm();
    loadSolargrafien();
  } catch (error) {
    console.error("Fehler beim Speichern:", error.message);
    showMessage("Fehler: " + error.message, true);
  } finally {
    btnSubmit.disabled = false;
    // resetForm sets text to 'Speichern', so we only update it if we are still editing
    const currentId = document.getElementById("edit-id").value;
    btnSubmit.textContent = currentId ? "Aktualisieren" : "Speichern";
  }
});

// Extrahiert den Storage-Pfad aus einer öffentlichen Supabase-URL (nur eigener Bucket)
function extractStoragePath(url, bucket = "solargrafien-bilder") {
  if (!url || typeof url !== "string") return null;
  const marker = `/storage/v1/object/public/${bucket}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  const rawPath = url.substring(idx + marker.length).split("?")[0];
  try {
    return decodeURIComponent(rawPath) || null;
  } catch (e) {
    return rawPath || null;
  }
}

// 4. DELETE: Eintrag (und zugehörige Bilder im Storage) löschen
async function deleteSolargrafie(id) {
  if (
    !confirm(
      "Möchtest du diesen Eintrag wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.",
    )
  ) {
    return;
  }

  try {
    const existing = alleSolargrafien.find((s) => s.id == id);
    const storagePaths = Array.from(
      new Set(
        [
          existing?.bild_haupt,
          existing?.bild_doku,
          existing?.bild_raw,
          existing?.bild_thumbnail,
        ]
          .map((u) => extractStoragePath(u))
          .filter(Boolean),
      ),
    );

    const { error } = await supabaseClient
      .from("solargrafien")
      .delete()
      .eq("id", id);

    if (error) throw error;

    if (storagePaths.length > 0) {
      const { error: storageError } = await supabaseClient.storage
        .from("solargrafien-bilder")
        .remove(storagePaths);
      if (storageError) {
        console.warn("Storage-Cleanup unvollständig:", storageError.message);
      }
    }

    showMessage("Eintrag erfolgreich gelöscht.");
    loadSolargrafien();

    // Wenn der gelöschte Eintrag gerade bearbeitet wurde, Formular leeren
    if (document.getElementById("edit-id").value === id.toString()) {
      resetForm();
    }
  } catch (error) {
    console.error("Fehler beim Löschen:", error.message);
    showMessage("Fehler beim Löschen: " + error.message, true);
  }
}

// --- Admin Map Logic ---
const btnOpenMap = document.getElementById("btn-open-map");
const adminMapModal = document.getElementById("admin-map-modal");
const btnAdminMapCancel = document.getElementById("btn-admin-map-cancel");
const btnAdminMapAccept = document.getElementById("btn-admin-map-accept");
const btnAdminMapSearch = document.getElementById("btn-admin-map-search");
const adminMapSearchInput = document.getElementById("admin-map-search");

let adminMap = null;
let adminMarker = null;
let selectedLatLng = null;

// Nominatim Geocoding function
async function searchAddress() {
  const query = adminMapSearchInput.value.trim();
  if (!query) return;

  btnAdminMapSearch.disabled = true;
  btnAdminMapSearch.textContent = "Sucht...";

  try {
    const response = await fetch(
      "https://nominatim.openstreetmap.org/search?format=json&q=" +
        encodeURIComponent(query),
      {
        headers: { "User-Agent": "Solargrafie-Map-Admin" },
      },
    );
    const data = await response.json();

    if (data && data.length > 0) {
      const lat = parseFloat(data[0].lat);
      const lon = parseFloat(data[0].lon);
      const newLatLng = [lat, lon];

      adminMap.setView(newLatLng, 13);
      if (adminMarker) {
        adminMarker.setLatLng(newLatLng);
      } else {
        adminMarker = L.marker(newLatLng, { draggable: true }).addTo(adminMap);
        adminMarker.on("dragend", function (event) {
          selectedLatLng = event.target.getLatLng();
        });
      }
      selectedLatLng = L.latLng(lat, lon);
    } else {
      alert("Keine Resultate gefunden.");
    }
  } catch (error) {
    console.error("Geocoding Error:", error);
    alert("Fehler bei der Adresssuche.");
  } finally {
    btnAdminMapSearch.disabled = false;
    btnAdminMapSearch.textContent = "Suchen";
  }
}

// Open modal and init map
btnOpenMap.addEventListener("click", () => {
  adminMapModal.classList.remove("hidden");

  const currentLat = parseFloat(document.getElementById("lat").value);
  const currentLng = parseFloat(document.getElementById("lng").value);

  let startLatLng = [46.8, 8.2]; // Schweiz Default
  let startZoom = 7;
  let placeMarker = false;

  if (!isNaN(currentLat) && !isNaN(currentLng)) {
    startLatLng = [currentLat, currentLng];
    startZoom = 13;
    placeMarker = true;
    selectedLatLng = L.latLng(currentLat, currentLng);
  } else {
    selectedLatLng = null;
  }

  if (!adminMap) {
    // Initialisiere die Karte
    adminMap = L.map("admin-map").setView(startLatLng, startZoom);

    // Wir nutzen den Standard OpenStreetMap layer wie im Haupt-Frontend
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(adminMap);

    adminMap.on("click", function (e) {
      if (!adminMarker) {
        adminMarker = L.marker(e.latlng, { draggable: true }).addTo(adminMap);
        adminMarker.on("dragend", function (event) {
          selectedLatLng = event.target.getLatLng();
        });
      } else {
        adminMarker.setLatLng(e.latlng);
      }
      selectedLatLng = e.latlng;
    });
  } else {
    adminMap.setView(startLatLng, startZoom);
    adminMap.invalidateSize();
  }

  // Handle marker based on existing values
  if (placeMarker) {
    if (!adminMarker) {
      adminMarker = L.marker(startLatLng, { draggable: true }).addTo(adminMap);
      adminMarker.on("dragend", function (event) {
        selectedLatLng = event.target.getLatLng();
      });
    } else {
      adminMarker.setLatLng(startLatLng);
    }
  } else {
    if (adminMarker) {
      adminMap.removeLayer(adminMarker);
      adminMarker = null;
    }
  }
});

btnAdminMapCancel.addEventListener("click", () => {
  adminMapModal.classList.add("hidden");
});

btnAdminMapAccept.addEventListener("click", () => {
  if (selectedLatLng) {
    document.getElementById("lat").value = selectedLatLng.lat.toFixed(6);
    document.getElementById("lng").value = selectedLatLng.lng.toFixed(6);
  }
  adminMapModal.classList.add("hidden");
});

btnAdminMapSearch.addEventListener("click", searchAddress);
adminMapSearchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    searchAddress();
  }
});
// --- End Admin Map Logic ---

// Tab Navigation Logik

function updateMobileNav(activeId) {
  document.querySelectorAll(".admin-bottom-nav .nav-item").forEach((btn) => {
    btn.classList.remove("active");
  });
  const mobileBtn = document.getElementById("mobile-btn-" + activeId);
  if (mobileBtn) {
    mobileBtn.classList.add("active");
  }
}

function switchTab(tabId) {
  updateMobileNav(tabId);
  // Hide alle Tabs
  tabSolargrafien.classList.add("hidden");
  if (tabGuide) tabGuide.classList.add("hidden");
  if (tabAnalyse) tabAnalyse.classList.add("hidden");
  tabTranslations.classList.add("hidden");
  tabUsers.classList.add("hidden");
  if (tabCountries) tabCountries.classList.add("hidden");

  // Reset Buttons
  tabBtnSolargrafien.classList.replace("btn", "btn-secondary");
  if (tabBtnGuide) tabBtnGuide.classList.replace("btn", "btn-secondary");
  if (tabBtnAnalyse) tabBtnAnalyse.classList.replace("btn", "btn-secondary");
  tabBtnTranslations.classList.replace("btn", "btn-secondary");
  tabBtnUsers.classList.replace("btn", "btn-secondary");
  if (tabBtnCountries) tabBtnCountries.classList.replace("btn", "btn-secondary");

  if (tabId === "solargrafien") {
    tabSolargrafien.classList.remove("hidden");
    tabBtnSolargrafien.classList.replace("btn-secondary", "btn");
    loadSolargrafien();
  } else if (tabId === "guide") {
    if (tabGuide) tabGuide.classList.remove("hidden");
    if (tabBtnGuide) tabBtnGuide.classList.replace("btn-secondary", "btn");
    applyAdminTranslations();
  } else if (tabId === "analyse") {
    if (tabAnalyse) tabAnalyse.classList.remove("hidden");
    if (tabBtnAnalyse) tabBtnAnalyse.classList.replace("btn-secondary", "btn");
    applyAdminTranslations();
    ensureAnalyseView(activeAnalyseView);
  } else if (tabId === "translations") {
    tabTranslations.classList.remove("hidden");
    tabBtnTranslations.classList.replace("btn-secondary", "btn");
    loadTranslations();
  } else if (tabId === "users") {
    tabUsers.classList.remove("hidden");
    tabBtnUsers.classList.replace("btn-secondary", "btn");
    loadAdmins();
  } else if (tabId === "countries") {
    if (tabCountries) tabCountries.classList.remove("hidden");
    if (tabBtnCountries) tabBtnCountries.classList.replace("btn-secondary", "btn");
    loadCountries();
  }
}

tabBtnSolargrafien.addEventListener("click", () => switchTab("solargrafien"));
if (tabBtnGuide) {
  tabBtnGuide.addEventListener("click", () => switchTab("guide"));
}
if (tabBtnAnalyse) {
  tabBtnAnalyse.addEventListener("click", () => switchTab("analyse"));
}
tabBtnTranslations.addEventListener("click", () => switchTab("translations"));
tabBtnUsers.addEventListener("click", () => switchTab("users"));
if (tabBtnCountries) {
  tabBtnCountries.addEventListener("click", () => switchTab("countries"));
}

// ----------------------------------------------------
// KAMERA-ANALYSE & 3D-MODELL (HELIOS-D)
// ----------------------------------------------------
let activeAnalyseView = "3d";
const analyseFrame3d = document.getElementById("analyse-iframe-3d");
const analyseFrameSlides = document.getElementById("analyse-iframe-slides");
const btnAnalyseView3d = document.getElementById("btn-analyse-view-3d");
const btnAnalyseViewSlides = document.getElementById("btn-analyse-view-slides");
const btnAnalyseReload = document.getElementById("btn-analyse-reload");
const btnAnalyseFullscreen = document.getElementById("btn-analyse-fullscreen");

function getAnalyseEmbedLang(rawLang) {
  const l = rawLang || localStorage.getItem("app_lang") || document.documentElement.lang || "de";
  return l === "ru" ? "ru" : "de";
}

function ensureAnalyseView(view) {
  activeAnalyseView = view === "slides" ? "slides" : "3d";
  const embedLang = getAnalyseEmbedLang();
  const isSlides = activeAnalyseView === "slides";

  if (btnAnalyseView3d) {
    btnAnalyseView3d.classList.toggle("btn-secondary", isSlides);
  }
  if (btnAnalyseViewSlides) {
    btnAnalyseViewSlides.classList.toggle("btn-secondary", !isSlides);
  }
  if (analyseFrame3d) analyseFrame3d.classList.toggle("hidden", isSlides);
  if (analyseFrameSlides) analyseFrameSlides.classList.toggle("hidden", !isSlides);

  const activeFrame = isSlides ? analyseFrameSlides : analyseFrame3d;
  if (activeFrame && !activeFrame.getAttribute("src")) {
    const base = activeFrame.getAttribute("data-src");
    if (base) activeFrame.setAttribute("src", `${base}&lang=${embedLang}`);
  }
  if (btnAnalyseFullscreen) {
    btnAnalyseFullscreen.setAttribute(
      "href",
      isSlides
        ? `analyse/praesentation-solargrafie.html?lang=${embedLang}`
        : `analyse/helios-d-3d-modell.html?lang=${embedLang}`,
    );
  }
  syncAnalyseLang(embedLang);
}

function syncAnalyseLang(rawLang) {
  const targetLang = getAnalyseEmbedLang(rawLang);
  [analyseFrame3d, analyseFrameSlides].forEach((frame) => {
    if (frame && frame.contentWindow && frame.getAttribute("src")) {
      frame.contentWindow.postMessage(
        { type: "setLang", lang: targetLang },
        window.location.origin,
      );
    }
  });
  if (btnAnalyseFullscreen) {
    btnAnalyseFullscreen.setAttribute(
      "href",
      activeAnalyseView === "slides"
        ? `analyse/praesentation-solargrafie.html?lang=${targetLang}`
        : `analyse/helios-d-3d-modell.html?lang=${targetLang}`,
    );
  }
}

if (btnAnalyseView3d) {
  btnAnalyseView3d.addEventListener("click", () => ensureAnalyseView("3d"));
}
if (btnAnalyseViewSlides) {
  btnAnalyseViewSlides.addEventListener("click", () => ensureAnalyseView("slides"));
}
if (btnAnalyseReload) {
  btnAnalyseReload.addEventListener("click", () => {
    const activeFrame = activeAnalyseView === "slides" ? analyseFrameSlides : analyseFrame3d;
    if (activeFrame) {
      const base = activeFrame.getAttribute("data-src");
      if (base) activeFrame.setAttribute("src", `${base}&lang=${getAnalyseEmbedLang()}`);
    }
  });
}

// ----------------------------------------------------
// TRANSLATIONS CRUD LOGIK
// ----------------------------------------------------

const translationsList = document.getElementById("translations-list");
const translationForm = document.getElementById("translation-form");
const btnNewTranslation = document.getElementById("btn-new-translation");
const btnRefreshTranslations = document.getElementById(
  "btn-refresh-translations",
);
const btnCancelTranslation = document.getElementById("btn-cancel-translation");
const formTitleTranslation = document.getElementById("form-title-translation");

async function loadTranslations() {
  translationsList.innerHTML = "<p>Lade Übersetzungen...</p>";
  try {
    const { data, error } = await supabaseClient
      .from("translations")
      .select("*");

    if (error) throw error;
    renderTranslationsList(data);
  } catch (error) {
    console.error("Fehler beim Laden der Übersetzungen:", error);
    translationsList.innerHTML = `<p style="color: red;">Fehler: ${escapeHtml(error.message)}</p>`;
  }
}

function renderTranslationsList(data) {
  translationsList.innerHTML = "";
  if (data.length === 0) {
    translationsList.innerHTML = "<p>Keine Übersetzungen gefunden.</p>";
    return;
  }

  data.forEach((item) => {
    const div = document.createElement("div");
    div.className = "list-item";
    div.dataset.key = item.key || "";

    const infoDiv = document.createElement("div");
    infoDiv.innerHTML = `<strong>${escapeHtml(item.key)}</strong> - DE: ${item.de ? escapeHtml(item.de.substring(0, 30)) + "..." : ""}`;

    const actionDiv = document.createElement("div");
    actionDiv.className = "list-actions";

    const btnEdit = document.createElement("button");
    btnEdit.className = "btn btn-small";
    btnEdit.textContent = "Bearbeiten";
    btnEdit.onclick = () => editTranslation(item);

    const btnDelete = document.createElement("button");
    btnDelete.className = "btn btn-small btn-secondary";
    btnDelete.textContent = tr("admin_btn_delete", "Löschen");
    btnDelete.onclick = () => deleteTranslation(item.key);

    actionDiv.appendChild(btnEdit);
    actionDiv.appendChild(btnDelete);

    div.appendChild(infoDiv);
    div.appendChild(actionDiv);
    translationsList.appendChild(div);
  });
}

function editTranslation(item) {
  formTitleTranslation.setAttribute("data-i18n", "admin_form_title_edit");
  formTitleTranslation.textContent = getTranslation("admin_form_title_edit");
  btnCancelTranslation.classList.remove("hidden");

  document.getElementById("edit-id-translation").value = item.key;
  document.getElementById("trans-key").value = item.key || "";
  document.getElementById("trans-de").value = item.de || "";
  document.getElementById("trans-en").value = item.en || "";
  document.getElementById("trans-fr").value = item.fr || "";
  document.getElementById("trans-it").value = item.it || "";
  document.getElementById("trans-uk").value = item.uk || "";
  document.getElementById("trans-ru").value = item.ru || "";
  document.getElementById("trans-es").value = item.es || "";

  document.getElementById("trans-key").scrollIntoView({ behavior: "smooth" });
}

async function deleteTranslation(id) {
  if (!confirm("Diese Übersetzung wirklich löschen?")) return;

  showMessage(tr("admin_msg_deleting", "Lösche..."));
  try {
    const { error } = await supabaseClient
      .from("translations")
      .delete()
      .eq("key", id);

    if (error) throw error;
    showMessage("Übersetzung erfolgreich gelöscht.");
    loadTranslations();
  } catch (error) {
    showMessage("Fehler beim Löschen: " + error.message, true);
  }
}

translationForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("edit-id-translation").value;
  const payload = {
    key: document.getElementById("trans-key").value,
    de: document.getElementById("trans-de").value,
    en: document.getElementById("trans-en").value,
    fr: document.getElementById("trans-fr").value,
    it: document.getElementById("trans-it").value,
    uk: document.getElementById("trans-uk").value,
    ru: document.getElementById("trans-ru").value,
    es: document.getElementById("trans-es").value,
  };

  showMessage("Speichere...");

  try {
    if (id) {
      // UPDATE
      const { error } = await supabaseClient
        .from("translations")
        .update(payload)
        .eq("key", id);
      if (error) throw error;
      showMessage("Übersetzung aktualisiert.");
    } else {
      // INSERT
      const { error } = await supabaseClient
        .from("translations")
        .insert([payload]);
      if (error) throw error;
      showMessage("Übersetzung erstellt.");
    }

    translationForm.reset();
    document.getElementById("edit-id-translation").value = "";
    formTitleTranslation.setAttribute("data-i18n", "admin_form_title_new");
    formTitleTranslation.textContent = getTranslation("admin_form_title_new");
    btnCancelTranslation.classList.add("hidden");
    loadTranslations();
  } catch (error) {
    showMessage("Fehler beim Speichern: " + error.message, true);
  }
});

btnNewTranslation.addEventListener("click", () => {
  translationForm.reset();
  document.getElementById("edit-id-translation").value = "";
  formTitleTranslation.setAttribute("data-i18n", "admin_form_title_new");
  formTitleTranslation.textContent = getTranslation("admin_form_title_new");
  btnCancelTranslation.classList.add("hidden");
});

btnRefreshTranslations.addEventListener("click", () => {
  loadTranslations();
});

btnCancelTranslation.addEventListener("click", () => {
  translationForm.reset();
  document.getElementById("edit-id-translation").value = "";
  formTitleTranslation.setAttribute("data-i18n", "admin_form_title_new");
  formTitleTranslation.textContent = getTranslation("admin_form_title_new");
  btnCancelTranslation.classList.add("hidden");
});

// ----------------------------------------------------
// USERS (ADMINS) CRUD LOGIK
// ----------------------------------------------------

const usersList = document.getElementById("users-list");
const userForm = document.getElementById("user-form");
const btnNewUser = document.getElementById("btn-new-user");
const btnRefreshUsers = document.getElementById("btn-refresh-users");
const btnCancelUser = document.getElementById("btn-cancel-user");
const formTitleUser = document.getElementById("form-title-user");

async function loadAdmins() {
  usersList.innerHTML = "<p>Lade Benutzer...</p>";
  try {
    const { data, error } = await supabaseClient.from("admins").select("*");

    if (error) throw error;
    renderAdminsList(data);
  } catch (error) {
    console.error("Fehler beim Laden der Benutzer:", error);
    usersList.innerHTML = `<p style="color: red;">Fehler: ${escapeHtml(error.message)}</p>`;
  }
}

function renderAdminsList(data) {
  usersList.innerHTML = "";
  if (data.length === 0) {
    usersList.innerHTML = "<p>Keine Benutzer gefunden.</p>";
    return;
  }

  data.forEach((item) => {
    const div = document.createElement("div");
    div.className = "list-item";
    div.dataset.email = item.email || "";

    const infoDiv = document.createElement("div");
    infoDiv.innerHTML = `<strong>${escapeHtml(item.email)}</strong> - Rolle: ${escapeHtml(item.rolle)}`;

    const actionDiv = document.createElement("div");
    actionDiv.className = "list-actions";

    const btnEdit = document.createElement("button");
    btnEdit.className = "btn btn-small";
    btnEdit.textContent = "Bearbeiten";
    btnEdit.onclick = () => editAdmin(item);

    const btnDelete = document.createElement("button");
    btnDelete.className = "btn btn-small btn-secondary";
    btnDelete.textContent = tr("admin_btn_delete", "Löschen");
    btnDelete.onclick = () => deleteAdmin(item.email);

    actionDiv.appendChild(btnEdit);
    actionDiv.appendChild(btnDelete);

    div.appendChild(infoDiv);
    div.appendChild(actionDiv);
    usersList.appendChild(div);
  });
}

function editAdmin(item) {
  formTitleUser.setAttribute("data-i18n", "admin_form_title_edit");
  formTitleUser.textContent = getTranslation("admin_form_title_edit");
  btnCancelUser.classList.remove("hidden");

  document.getElementById("edit-id-user").value = item.email;
  document.getElementById("user-email-input").value = item.email || "";
  document.getElementById("user-rolle").value = item.rolle || "erfasser";

  document
    .getElementById("user-email-input")
    .scrollIntoView({ behavior: "smooth" });
}

async function deleteAdmin(id) {
  if (!confirm("Diesen Benutzer wirklich löschen?")) return;

  showMessage(tr("admin_msg_deleting", "Lösche..."));
  try {
    const { error } = await supabaseClient
      .from("admins")
      .delete()
      .eq("email", id);

    if (error) throw error;
    showMessage("Benutzer erfolgreich gelöscht.");
    loadAdmins();
  } catch (error) {
    showMessage("Fehler beim Löschen: " + error.message, true);
  }
}

userForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("edit-id-user").value;
  const payload = {
    email: document.getElementById("user-email-input").value,
    rolle: document.getElementById("user-rolle").value,
  };

  showMessage("Speichere...");

  try {
    if (id) {
      // UPDATE
      const { error } = await supabaseClient
        .from("admins")
        .update(payload)
        .eq("email", id);
      if (error) throw error;
      showMessage("Benutzer aktualisiert.");
    } else {
      // INSERT
      const { error } = await supabaseClient.from("admins").insert([payload]);
      if (error) throw error;
      showMessage("Benutzer erstellt.");
    }

    userForm.reset();
    document.getElementById("edit-id-user").value = "";
    formTitleUser.setAttribute("data-i18n", "admin_form_title_new");
    formTitleUser.textContent = getTranslation("admin_form_title_new");
    btnCancelUser.classList.add("hidden");
    loadAdmins();
  } catch (error) {
    showMessage("Fehler beim Speichern: " + error.message, true);
  }
});

btnNewUser.addEventListener("click", () => {
  userForm.reset();
  document.getElementById("edit-id-user").value = "";
  formTitleUser.setAttribute("data-i18n", "admin_form_title_new");
  formTitleUser.textContent = getTranslation("admin_form_title_new");
  btnCancelUser.classList.add("hidden");
});

btnRefreshUsers.addEventListener("click", () => {
  loadAdmins();
});

btnCancelUser.addEventListener("click", () => {
  userForm.reset();
  document.getElementById("edit-id-user").value = "";
  formTitleUser.setAttribute("data-i18n", "admin_form_title_new");
  formTitleUser.textContent = getTranslation("admin_form_title_new");
  btnCancelUser.classList.add("hidden");
});

window.addEventListener("storage", function (e) {
  if (e.key === "app_lang") {
    applyAdminTranslations();
  }
});
// Search functionality

let currentFilter = "all";

function applyListFilters() {
  const searchTerm = searchInput ? searchInput.value.toLowerCase() : "";
  const items = solargrafienList.querySelectorAll(".list-item");

  items.forEach((item) => {
    const titel = item.dataset.titel || "";
    const owner = item.dataset.owner || "";

    // Check search term
    const matchesSearch =
      titel.includes(searchTerm) || owner.includes(searchTerm);

    // Check filter
    let matchesFilter = true;
    if (currentFilter === "active") {
      matchesFilter = item.dataset.isAktiv === "true";
    } else if (currentFilter === "calculated") {
      matchesFilter = item.dataset.isBerechnet === "true";
    } else if (currentFilter === "draft") {
      matchesFilter = item.dataset.isEntwurf === "true";
    }

    if (matchesSearch && matchesFilter) {
      item.style.display = "flex";
    } else {
      item.style.display = "none";
    }
  });
}

if (searchInput) {
  searchInput.addEventListener("input", applyListFilters);
}

// Filter Chips Setup
document.querySelectorAll(".filter-chip").forEach((chip) => {
  chip.addEventListener("click", (e) => {
    document
      .querySelectorAll(".filter-chip")
      .forEach((c) => c.classList.remove("active"));
    const clickedChip = e.currentTarget;
    clickedChip.classList.add("active");

    const i18nKey = clickedChip.getAttribute("data-i18n");
    if (i18nKey === "admin_filter_active") {
      currentFilter = "active";
    } else if (i18nKey === "admin_filter_calculated") {
      currentFilter = "calculated";
    } else if (i18nKey === "admin_filter_draft") {
      currentFilter = "draft";
    } else {
      currentFilter = "all";
    }

    applyListFilters();
  });
});

if (searchTranslationsInput) {
  searchTranslationsInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const items = translationsList.querySelectorAll(".list-item");

    items.forEach((item) => {
      const key = (item.dataset.key || "").toLowerCase();
      // To search through translation values, we can read the dataset attributes we add during rendering,
      // or we can read the text content if they are displayed.
      // Since translation items usually display some of their content or we have all languages in dataset:
      let found = key.includes(searchTerm);

      if (!found) {
        // Let's check the languages stored in dataset or just check the text content of the item
        const itemText = item.textContent.toLowerCase();
        if (itemText.includes(searchTerm)) {
          found = true;
        }
      }

      if (found) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
}

if (searchUsersInput) {
  searchUsersInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const items = usersList.querySelectorAll(".list-item");

    items.forEach((item) => {
      const email = (item.dataset.email || "").toLowerCase();

      if (email.includes(searchTerm)) {
        item.style.display = "flex";
      } else {
        item.style.display = "none";
      }
    });
  });
}

// Zurück-Button für Mobile (Listenansicht wieder einblenden)
const btnMobileBack = document.getElementById("btn-mobile-back");
if (btnMobileBack) {
  btnMobileBack.addEventListener("click", () => {
    document
      .getElementById("tab-solargrafien")
      .classList.remove("mobile-form-active");
  });
}

// ==========================================
// COUNTRIES LOGIC
// ==========================================

async function loadCountries() {
  if (!countriesList) return;
  countriesList.innerHTML = "<p>Lade Länder...</p>";
  if (countryFormContainer) countryFormContainer.classList.add("hidden");

  try {
    const { data: countries, error } = await supabaseClient
      .from("countries")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) throw error;
    renderCountriesList(countries || []);
  } catch (error) {
    console.error("Fehler beim Laden der Länder:", error);
    countriesList.innerHTML = `<div style="color: #ef4444; padding: 20px;">Fehler: ${escapeHtml(error.message)}</div>`;
  }
}

function renderCountriesList(countries) {
  if (!countries || countries.length === 0) {
    countriesList.innerHTML =
      '<div style="padding: 20px; color: #94a3b8;">Keine Länder gefunden. Klicke oben auf "Neu", um ein Land anzulegen.</div>';
    return;
  }

  countriesList.innerHTML = "";
  countries.forEach((country) => {
    const item = document.createElement("div");
    item.className = "list-item";

    let flagDisplay = escapeHtml(country.flag || "");
    if (country.flag && country.flag.startsWith("https://")) {
      flagDisplay = `<img src="${escapeHtml(country.flag)}" alt="Flag" style="width: 20px; height: auto; vertical-align: middle; margin-right: 6px; border-radius: 2px;" />`;
    }

    const left = document.createElement("div");
    left.className = "list-item-left";
    left.innerHTML = `
      <div style="font-weight: 600; font-size: 16px;">${flagDisplay} ${escapeHtml(country.name_de)} (${escapeHtml(country.country_code)})</div>
      <div style="color: #94a3b8; font-size: 13px; margin-top: 4px;">Sort: ${country.sort_order ?? "-"} | Zoom: ${country.zoom_level ?? "-"} | Lat: ${country.lat ?? "-"}, Lng: ${country.lng ?? "-"}</div>
    `;

    const right = document.createElement("div");
    right.className = "list-item-right";
    right.style.display = "flex";
    right.style.gap = "8px";

    const btnEdit = document.createElement("button");
    btnEdit.className = "btn btn-small";
    btnEdit.type = "button";
    btnEdit.textContent = "Bearbeiten";
    btnEdit.onclick = () => openEditCountryForm(country);

    right.appendChild(btnEdit);
    item.appendChild(left);
    item.appendChild(right);
    countriesList.appendChild(item);
  });
}

function openNewCountryForm() {
  document.getElementById("country-form-title").innerText =
    tr("admin_country_form_new", "Neues Land anlegen");
  countryForm.reset();
  document.getElementById("country-id").value = "";
  document.getElementById("country-zoom").value = "7";
  document.getElementById("country-sort").value = "10";
  if (btnDeleteCountry) btnDeleteCountry.style.display = "none";
  countryFormContainer.classList.remove("hidden");
  countryFormContainer.scrollIntoView({ behavior: "smooth" });
}

function openEditCountryForm(country) {
  document.getElementById("country-form-title").innerText = tr(
    "admin_country_form_edit",
    "Land bearbeiten",
  );
  document.getElementById("country-id").value = country.id;
  document.getElementById("country-code").value = country.country_code || "";
  document.getElementById("country-flag").value = country.flag || "";
  document.getElementById("country-lat").value = country.lat ?? "";
  document.getElementById("country-lng").value = country.lng ?? "";
  document.getElementById("country-zoom").value = country.zoom_level ?? 7;
  document.getElementById("country-sort").value = country.sort_order ?? 10;

  document.getElementById("country-name-de").value = country.name_de || "";
  document.getElementById("country-name-en").value = country.name_en || "";
  document.getElementById("country-name-fr").value = country.name_fr || "";
  document.getElementById("country-name-it").value = country.name_it || "";
  document.getElementById("country-name-uk").value = country.name_uk || "";
  document.getElementById("country-name-ru").value = country.name_ru || "";
  document.getElementById("country-name-es").value = country.name_es || "";

  if (btnDeleteCountry) btnDeleteCountry.style.display = "inline-flex";
  countryFormContainer.classList.remove("hidden");
  countryFormContainer.scrollIntoView({ behavior: "smooth" });
}

async function saveCountry(e) {
  e.preventDefault();

  const id = document.getElementById("country-id").value;
  const data = {
    country_code: document
      .getElementById("country-code")
      .value.trim()
      .toLowerCase(),
    flag: document.getElementById("country-flag").value.trim(),
    lat: parseFloat(document.getElementById("country-lat").value),
    lng: parseFloat(document.getElementById("country-lng").value),
    zoom_level: parseInt(document.getElementById("country-zoom").value, 10),
    sort_order: parseInt(document.getElementById("country-sort").value, 10),
    name_de: document.getElementById("country-name-de").value.trim(),
    name_en: document.getElementById("country-name-en").value.trim(),
    name_fr: document.getElementById("country-name-fr").value.trim(),
    name_it: document.getElementById("country-name-it").value.trim(),
    name_uk: document.getElementById("country-name-uk").value.trim(),
    name_ru: document.getElementById("country-name-ru").value.trim(),
    name_es: document.getElementById("country-name-es").value.trim(),
  };

  const submitBtn = countryForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML = tr("admin_msg_saving", "Wird gespeichert...");
  submitBtn.disabled = true;

  try {
    if (id) {
      const { error } = await supabaseClient
        .from("countries")
        .update(data)
        .eq("id", id);
      if (error) throw error;
      showMessage("Land erfolgreich aktualisiert.");
    } else {
      const { error } = await supabaseClient.from("countries").insert([data]);
      if (error) throw error;
      showMessage("Land erfolgreich angelegt.");
    }

    countryFormContainer.classList.add("hidden");
    loadCountries();
  } catch (error) {
    console.error(error);
    showMessage("Fehler beim Speichern: " + error.message, true);
  } finally {
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }
}

async function deleteCountry() {
  const id = document.getElementById("country-id").value;
  if (!id) return;

  const confirmMsg = "Soll dieses Land wirklich endgültig gelöscht werden?";
  if (!confirm(confirmMsg)) return;

  btnDeleteCountry.innerHTML = tr("admin_msg_deleting", "Lösche...");
  btnDeleteCountry.disabled = true;

  try {
    const { error } = await supabaseClient
      .from("countries")
      .delete()
      .eq("id", id);

    if (error) throw error;

    showMessage("Land erfolgreich gelöscht.");
    countryFormContainer.classList.add("hidden");
    loadCountries();
  } catch (error) {
    console.error(error);
    showMessage("Fehler beim Löschen: " + error.message, true);
  } finally {
    btnDeleteCountry.innerHTML = tr("admin_btn_delete", "Löschen");
    btnDeleteCountry.disabled = false;
  }
}

const btnRefreshCountries = document.getElementById("btn-refresh-countries");
if (btnNewCountry) btnNewCountry.addEventListener("click", openNewCountryForm);
if (btnRefreshCountries)
  btnRefreshCountries.addEventListener("click", loadCountries);
if (btnCancelCountry) {
  btnCancelCountry.addEventListener("click", () => {
    countryFormContainer.classList.add("hidden");
  });
}
if (countryForm) countryForm.addEventListener("submit", saveCountry);
if (btnDeleteCountry) btnDeleteCountry.addEventListener("click", deleteCountry);
