/* =====================================================================
   Solargrafie Foto-Umwandler — 100 % lokal im Browser (kein Server-Upload)
   Unterstützt JPG, PNG, WebP und TIFF (via self-hosted UTIF.js).
   ===================================================================== */

(function () {
  "use strict";

  const cfg = typeof APP_CONFIG !== "undefined" ? APP_CONFIG : {};
  const MAX_PREVIEW_DIM = 1400;
  const MAX_EXPORT_DIM = 2400;

  // Hier später einfach den echten Ko-fi / BuyMeACoffee / TWINT-Link eintragen!
  const DONATE_CONFIG = {
    url: "https://ko-fi.com/solargrafie",
    email: "map.solargrafie@gmail.com",
  };

  const UI_STRINGS = {
    de: {
      pageTitle: "Foto-Umwandler",
      subtitle: "Negativ direkt im Browser umwandeln",
      navMap: "Karte",
      navGallery: "Galerie",
      navEditor: "Umwandler",
      privacyText: "Dein Originalbild verlässt niemals dein Gerät. Die Umwandlung läuft komplett lokal in deinem Browser – inklusive automatischem Entfernen von EXIF-/GPS-Daten beim Speichern.",
      privacyBadge: "100 % lokal · Privat",
      dropTitle: "Solargrafie-Scan auswählen oder ablegen",
      dropSub: "Fotografiere dein Papier direkt ab oder lade einen Scan als JPG, PNG, WebP oder TIFF. Kein Login, kein Upload auf fremde Server.",
      btnCamera: "Foto direkt machen",
      btnPick: "Datei auswählen",
      btnNewFile: "Neues Bild",
      btnCompare: "Vorher / Nachher",
      btnReset: "Zurücksetzen",
      beforeTag: "Original",
      afterTag: "Ergebnis",
      secHistogram: "Histogramm",
      secPresets: "Schnell-Presets",
      presetClassic: "Klassisch",
      presetWarm: "Warm & Klar",
      presetBW: "Schwarzweiss",
      presetNeutral: "Neutral",
      secBasic: "Grundkorrektur",
      btnInvert: "Invertieren",
      btnMirror: "Spiegeln",
      btnAutoContrast: "Auto-Kontrast",
      btnRotateL: "90° links",
      btnRotateR: "90° rechts",
      lblStraighten: "Horizont drehen",
      lblExposure: "Helligkeit",
      lblContrast: "Kontrast",
      lblGamma: "Gamma",
      lblSaturation: "Sättigung",
      secColor: "Farbbalance (Cyan-Stich)",
      lblTemp: "Wärme (Blau ↔ Gelb)",
      lblRed: "Rot",
      lblGreen: "Grün",
      lblBlue: "Blau",
      secExport: "Bei dir speichern",
      lblSize: "Max. Breite",
      sizeOriginal: "Original (bis 2400px)",
      btnDownload: "Fertiges Bild speichern",
      btnDonateHeader: "Kaffee spendieren",
      donateTitle: "Gefällt dir der kostenlose Umwandler?",
      donateSub: "Dieses Tool ist gratis, werbefrei und ohne Tracking. Wenn es dir geholfen hat, freuen wir uns über einen kleinen Beitrag für Betrieb & neue Kameras.",
      tierCoffee: "Ein Kaffee",
      tierBeans: "1 Pack Kaffeebohnen",
      tierSchool: "Kamera-Set für Schulen",
      donateHint: "Sicher & freiwillig über Ko-fi (0 % Plattformgebühr bei Einmalspenden, kein Konto nötig).",
      donateModalTitle: "Danke für deine Unterstützung!",
      donateModalPrototype: "Du hast gewählt: {tier} ({price}). Der Zahlungslink (z. B. Ko-fi, TWINT oder Schweizer QR-Rechnung) wird im nächsten Schritt hinterlegt.",
      donateModalReady: "Du hast gewählt: {tier} ({price}). Klicke unten, um sicher weiterzuleiten.",
      donateModalGo: "Weiter zur Unterstützung",
      donateModalMail: "Per E-Mail anfragen",
      statusLoaded: "Geladen: {name} ({w}×{h}px)",
      statusSaved: "Gespeichert als {name} (EXIF/GPS entfernt).",
      statusDecoding: "Bild wird geladen...",
      statusErrType: "Bitte ein Bild auswählen (JPG, PNG, WebP oder TIFF).",
      statusErrRead: "Bild konnte nicht gelesen werden.",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    en: {
      pageTitle: "Photo Converter",
      subtitle: "Invert solarigraphs right in your browser",
      navMap: "Map",
      navGallery: "Gallery",
      navEditor: "Converter",
      privacyText: "Your original image never leaves your device. Everything runs locally in your browser – EXIF and GPS data are automatically stripped when saving.",
      privacyBadge: "100% local · Private",
      dropTitle: "Drop or choose a solarigraph scan",
      dropSub: "Snap a photo directly or pick a scan (JPG, PNG, WebP, or TIFF). No login, no upload to external servers.",
      btnCamera: "Take photo",
      btnPick: "Choose file",
      btnNewFile: "New image",
      btnCompare: "Before / After",
      btnReset: "Reset",
      beforeTag: "Original",
      afterTag: "Result",
      secHistogram: "Histogram",
      secPresets: "Quick presets",
      presetClassic: "Classic",
      presetWarm: "Warm & Crisp",
      presetBW: "Black & White",
      presetNeutral: "Neutral",
      secBasic: "Basic adjustments",
      btnInvert: "Invert",
      btnMirror: "Mirror",
      btnAutoContrast: "Auto contrast",
      btnRotateL: "90° left",
      btnRotateR: "90° right",
      lblStraighten: "Straighten",
      lblExposure: "Brightness",
      lblContrast: "Contrast",
      lblGamma: "Gamma",
      lblSaturation: "Saturation",
      secColor: "Color balance (Cyan cast)",
      lblTemp: "Warmth (Blue ↔ Yellow)",
      lblRed: "Red",
      lblGreen: "Green",
      lblBlue: "Blue",
      secExport: "Save to device",
      lblSize: "Max width",
      sizeOriginal: "Original (up to 2400px)",
      btnDownload: "Download image",
      btnDonateHeader: "Buy a coffee",
      donateTitle: "Enjoying this free converter?",
      donateSub: "This tool is free, ad-free, and tracking-free. If it helped you, a small tip helps keep the map and school projects going.",
      tierCoffee: "One coffee",
      tierBeans: "Bag of coffee beans",
      tierSchool: "School camera kit",
      donateHint: "Safe & voluntary via Ko-fi (0% platform fee on one-off tips, no account required).",
      donateModalTitle: "Thank you for your support!",
      donateModalPrototype: "Selected: {tier} ({price}). Payment link (e.g. Ko-fi, TWINT, or Swiss QR invoice) will be connected in the next step.",
      donateModalReady: "Selected: {tier} ({price}). Click below to continue safely.",
      donateModalGo: "Continue to support",
      donateModalMail: "Ask via email",
      statusLoaded: "Loaded: {name} ({w}×{h}px)",
      statusSaved: "Saved as {name} (EXIF/GPS stripped).",
      statusDecoding: "Loading image...",
      statusErrType: "Please choose an image file (JPG, PNG, WebP, or TIFF).",
      statusErrRead: "Could not read image.",
      imprint: "Imprint",
      privacy: "Privacy",
    },
    fr: {
      pageTitle: "Convertisseur photo",
      subtitle: "Convertir un négatif dans le navigateur",
      navMap: "Carte",
      navGallery: "Galerie",
      navEditor: "Convertisseur",
      privacyText: "Votre image originale ne quitte jamais votre appareil. Tout est traité localement – les données EXIF/GPS sont supprimées à l'enregistrement.",
      privacyBadge: "100 % local · Privé",
      dropTitle: "Déposez ou choisissez un scan",
      dropSub: "Prenez une photo ou ouvrez un scan JPG, PNG, WebP ou TIFF. Sans compte, sans envoi serveur.",
      btnCamera: "Prendre une photo",
      btnPick: "Choisir un fichier",
      btnNewFile: "Nouvelle image",
      btnCompare: "Avant / Après",
      btnReset: "Réinitialiser",
      beforeTag: "Original",
      afterTag: "Résultat",
      secHistogram: "Histogramme",
      secPresets: "Préréglages",
      presetClassic: "Classique",
      presetWarm: "Chaud & Net",
      presetBW: "Noir & Blanc",
      presetNeutral: "Neutre",
      secBasic: "Réglages de base",
      btnInvert: "Inverser",
      btnMirror: "Miroir",
      btnAutoContrast: "Contraste auto",
      btnRotateL: "90° gauche",
      btnRotateR: "90° droite",
      lblStraighten: "Redresser",
      lblExposure: "Luminosité",
      lblContrast: "Contraste",
      lblGamma: "Gamma",
      lblSaturation: "Saturation",
      secColor: "Balance des couleurs",
      lblTemp: "Chaleur",
      lblRed: "Rouge",
      lblGreen: "Vert",
      lblBlue: "Bleu",
      secExport: "Enregistrer",
      lblSize: "Largeur max.",
      sizeOriginal: "Original (max. 2400px)",
      btnDownload: "Télécharger l'image",
      btnDonateHeader: "Offrir un café",
      donateTitle: "Cet outil gratuit vous est utile ?",
      donateSub: "Gratuit, sans pub ni suivi. Un petit soutien aide à faire vivre la carte et les projets scolaires.",
      tierCoffee: "Un café",
      tierBeans: "Un paquet de café",
      tierSchool: "Kit caméra scolaire",
      donateHint: "Soutien sûr et volontaire via Ko-fi (0 % de frais de plateforme, sans compte requis).",
      donateModalTitle: "Merci pour votre soutien !",
      donateModalPrototype: "Sélection : {tier} ({price}). Le lien de paiement sera connecté à l'étape suivante.",
      donateModalReady: "Sélection : {tier} ({price}). Cliquez ci-dessous pour continuer.",
      donateModalGo: "Soutenir maintenant",
      donateModalMail: "Contacter par e-mail",
      statusLoaded: "Chargé : {name} ({w}×{h}px)",
      statusSaved: "Enregistré : {name} (EXIF/GPS retirés).",
      statusDecoding: "Chargement...",
      statusErrType: "Veuillez choisir une image (JPG, PNG, WebP, TIFF).",
      statusErrRead: "Impossible de lire l'image.",
      imprint: "Mentions légales",
      privacy: "Confidentialité",
    },
    it: {
      pageTitle: "Convertitore foto",
      subtitle: "Inverti le solargrafie nel browser",
      navMap: "Mappa",
      navGallery: "Galleria",
      navEditor: "Convertitore",
      privacyText: "L'immagine originale non lascia mai il tuo dispositivo. Tutto avviene in locale – i dati EXIF/GPS vengono rimossi al salvataggio.",
      privacyBadge: "100% locale · Privato",
      dropTitle: "Trascina o scegli una scansione",
      dropSub: "Scatta una foto o seleziona un file JPG, PNG, WebP o TIFF. Nessun login, nessun caricamento su server esterni.",
      btnCamera: "Scatta foto",
      btnPick: "Scegli file",
      btnNewFile: "Nuova immagine",
      btnCompare: "Prima / Dopo",
      btnReset: "Reimposta",
      beforeTag: "Originale",
      afterTag: "Risultato",
      secHistogram: "Istogramma",
      secPresets: "Preset rapidi",
      presetClassic: "Classico",
      presetWarm: "Caldo & Nitido",
      presetBW: "Bianco e nero",
      presetNeutral: "Neutro",
      secBasic: "Regolazioni base",
      btnInvert: "Inverti",
      btnMirror: "Specchia",
      btnAutoContrast: "Contrasto auto",
      btnRotateL: "90° sinistra",
      btnRotateR: "90° destra",
      lblStraighten: "Raddrizza",
      lblExposure: "Luminosità",
      lblContrast: "Contrasto",
      lblGamma: "Gamma",
      lblSaturation: "Saturazione",
      secColor: "Bilanciamento colore",
      lblTemp: "Calore",
      lblRed: "Rosso",
      lblGreen: "Verde",
      lblBlue: "Blu",
      secExport: "Salva sul dispositivo",
      lblSize: "Larghezza max.",
      sizeOriginal: "Originale (fino a 2400px)",
      btnDownload: "Scarica immagine",
      btnDonateHeader: "Offri un caffè",
      donateTitle: "Ti piace il convertitore gratuito?",
      donateSub: "Gratuito, senza pubblicità né tracciamento. Un piccolo contributo aiuta a sostenere la mappa e le scuole.",
      tierCoffee: "Un caffè",
      tierBeans: "Un pacco di caffè",
      tierSchool: "Kit camera per scuole",
      donateHint: "Sicuro e volontario tramite Ko-fi (0% commissione piattaforma, nessun account richiesto).",
      donateModalTitle: "Grazie per il supporto!",
      donateModalPrototype: "Scelto: {tier} ({price}). Il link di pagamento verrà collegato nel prossimo passaggio.",
      donateModalReady: "Scelto: {tier} ({price}). Clicca sotto per continuare.",
      donateModalGo: "Procedi al supporto",
      donateModalMail: "Scrivi via email",
      statusLoaded: "Caricato: {name} ({w}×{h}px)",
      statusSaved: "Salvato come {name} (EXIF/GPS rimossi).",
      statusDecoding: "Caricamento...",
      statusErrType: "Seleziona un'immagine (JPG, PNG, WebP, TIFF).",
      statusErrRead: "Impossibile leggere l'immagine.",
      imprint: "Note legali",
      privacy: "Privacy",
    },
    uk: {
      pageTitle: "Конвертер фото",
      subtitle: "Інвертуйте солярографії прямо в браузері",
      navMap: "Мапа",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      privacyText: "Оригінал фото ніколи не залишає ваш пристрій. Обробка відбувається локально, а EXIF/GPS-дані автоматично видаляються при збереженні.",
      privacyBadge: "100 % локально",
      dropTitle: "Перетягніть або оберіть скан",
      dropSub: "Зробіть фото або оберіть JPG, PNG, WebP чи TIFF. Без реєстрації та завантаження на сторонні сервери.",
      btnCamera: "Зробити фото",
      btnPick: "Обрати файл",
      btnNewFile: "Нове фото",
      btnCompare: "До / Після",
      btnReset: "Скинути",
      beforeTag: "Оригінал",
      afterTag: "Результат",
      secHistogram: "Гістограма",
      secPresets: "Швидкі пресети",
      presetClassic: "Класичний",
      presetWarm: "Теплий і чіткий",
      presetBW: "Чорно-білий",
      presetNeutral: "Нейтральний",
      secBasic: "Базові налаштування",
      btnInvert: "Інвертувати",
      btnMirror: "Віддзеркалити",
      btnAutoContrast: "Автоконтраст",
      btnRotateL: "90° ліворуч",
      btnRotateR: "90° праворуч",
      lblStraighten: "Вирівняти горизонт",
      lblExposure: "Яскравість",
      lblContrast: "Контраст",
      lblGamma: "Гамма",
      lblSaturation: "Насиченість",
      secColor: "Баланс кольору",
      lblTemp: "Тепло",
      lblRed: "Червоний",
      lblGreen: "Зелений",
      lblBlue: "Синій",
      secExport: "Зберегти у себе",
      lblSize: "Макс. ширина",
      sizeOriginal: "Оригінал (до 2400px)",
      btnDownload: "Зберегти фото",
      btnDonateHeader: "Пригостити кавою",
      donateTitle: "Подобається безкоштовний конвертер?",
      donateSub: "Інструмент безкоштовний, без реклами й стеження. Невелика підтримка допомагає розвивати мапу та шкільні проєкти.",
      tierCoffee: "Одна кава",
      tierBeans: "Пачка кави в зернах",
      tierSchool: "Набір камер для школи",
      donateHint: "Безпечно й добровільно через Ko-fi (0 % комісії платформи, без реєстрації).",
      donateModalTitle: "Дякуємо за підтримку!",
      donateModalPrototype: "Обрано: {tier} ({price}). Платіжне посилання буде додано на наступному кроці.",
      donateModalReady: "Обрано: {tier} ({price}). Натисніть нижче, щоб перейти.",
      donateModalGo: "Підтримати",
      donateModalMail: "Написати на email",
      statusLoaded: "Завантажено: {name} ({w}×{h}px)",
      statusSaved: "Збережено: {name} (EXIF/GPS видалено).",
      statusDecoding: "Завантаження...",
      statusErrType: "Оберіть зображення (JPG, PNG, WebP, TIFF).",
      statusErrRead: "Не вдалося прочитати файл.",
      imprint: "Імпринт",
      privacy: "Конфіденційність",
    },
    ru: {
      pageTitle: "Конвертер фото",
      subtitle: "Преобразование негатива прямо в браузере",
      navMap: "Карта",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      privacyText: "Исходный снимок никогда не покидает ваше устройство. Обработка идёт локально, а данные EXIF/GPS автоматически удаляются при сохранении.",
      privacyBadge: "100 % локально",
      dropTitle: "Перетащите или выберите скан",
      dropSub: "Снимите фото прямо сейчас или выберите JPG, PNG, WebP или TIFF. Без входа и отправки на сторонние серверы.",
      btnCamera: "Сделать фото",
      btnPick: "Выбрать файл",
      btnNewFile: "Новое фото",
      btnCompare: "До / После",
      btnReset: "Сбросить",
      beforeTag: "Оригинал",
      afterTag: "Результат",
      secHistogram: "Гистограмма",
      secPresets: "Быстрые пресеты",
      presetClassic: "Классика",
      presetWarm: "Тёплый и чёткий",
      presetBW: "Чёрно-белый",
      presetNeutral: "Нейтральный",
      secBasic: "Базовые настройки",
      btnInvert: "Инвертировать",
      btnMirror: "Отразить",
      btnAutoContrast: "Автоконтраст",
      btnRotateL: "90° влево",
      btnRotateR: "90° вправо",
      lblStraighten: "Выровнять горизонт",
      lblExposure: "Яркость",
      lblContrast: "Контраст",
      lblGamma: "Гамма",
      lblSaturation: "Насыщенность",
      secColor: "Баланс цвета",
      lblTemp: "Тепло",
      lblRed: "Красный",
      lblGreen: "Зелёный",
      lblBlue: "Синий",
      secExport: "Сохранить у себя",
      lblSize: "Макс. ширина",
      sizeOriginal: "Оригинал (до 2400px)",
      btnDownload: "Сохранить фото",
      btnDonateHeader: "Угостить кофе",
      donateTitle: "Нравится бесплатный конвертер?",
      donateSub: "Инструмент бесплатный, без рекламы и слежки. Небольшая поддержка помогает развивать карту и школьные проекты.",
      tierCoffee: "Один кофе",
      tierBeans: "Пачка кофе в зёрнах",
      tierSchool: "Набор камер для школы",
      donateHint: "Безопасно и добровольно через Ko-fi (0 % комиссии платформы, без регистрации).",
      donateModalTitle: "Спасибо за поддержку!",
      donateModalPrototype: "Выбрано: {tier} ({price}). Ссылка для оплаты будет подключена на следующем шаге.",
      donateModalReady: "Выбрано: {tier} ({price}). Нажмите ниже, чтобы перейти.",
      donateModalGo: "Поддержать",
      donateModalMail: "Написать на email",
      statusLoaded: "Загружено: {name} ({w}×{h}px)",
      statusSaved: "Сохранено: {name} (EXIF/GPS удалены).",
      statusDecoding: "Загрузка...",
      statusErrType: "Выберите изображение (JPG, PNG, WebP, TIFF).",
      statusErrRead: "Не удалось прочитать изображение.",
      imprint: "Выходные данные",
      privacy: "Конфиденциальность",
    },
    es: {
      pageTitle: "Conversor de fotos",
      subtitle: "Convierte negativos en tu navegador",
      navMap: "Mapa",
      navGallery: "Galería",
      navEditor: "Conversor",
      privacyText: "Tu imagen original nunca sale de tu dispositivo. Todo ocurre en local y los datos EXIF/GPS se eliminan al guardar.",
      privacyBadge: "100 % local · Privado",
      dropTitle: "Arrastra o elige un escaneo",
      dropSub: "Haz una foto o elige JPG, PNG, WebP o TIFF. Sin cuenta ni subida a servidores externos.",
      btnCamera: "Hacer foto",
      btnPick: "Elegir archivo",
      btnNewFile: "Nueva imagen",
      btnCompare: "Antes / Después",
      btnReset: "Restablecer",
      beforeTag: "Original",
      afterTag: "Resultado",
      secHistogram: "Histograma",
      secPresets: "Ajustes rápidos",
      presetClassic: "Clásico",
      presetWarm: "Cálido y nítido",
      presetBW: "Blanco y negro",
      presetNeutral: "Neutro",
      secBasic: "Ajustes básicos",
      btnInvert: "Invertir",
      btnMirror: "Espejo",
      btnAutoContrast: "Contraste auto",
      btnRotateL: "90° izq.",
      btnRotateR: "90° der.",
      lblStraighten: "Enderezar",
      lblExposure: "Brillo",
      lblContrast: "Contraste",
      lblGamma: "Gamma",
      lblSaturation: "Saturación",
      secColor: "Balance de color",
      lblTemp: "Calidez",
      lblRed: "Rojo",
      lblGreen: "Verde",
      lblBlue: "Azul",
      secExport: "Guardar en tu dispositivo",
      lblSize: "Ancho máx.",
      sizeOriginal: "Original (hasta 2400px)",
      btnDownload: "Descargar imagen",
      btnDonateHeader: "Invitar a un café",
      donateTitle: "¿Te gusta este conversor gratuito?",
      donateSub: "Gratis, sin anuncios ni rastreo. Un pequeño apoyo ayuda a mantener el mapa y los proyectos escolares.",
      tierCoffee: "Un café",
      tierBeans: "Bolsa de café en grano",
      tierSchool: "Kit de cámaras escolares",
      donateHint: "Seguro y voluntario mediante Ko-fi (0 % de comisión de plataforma, sin cuenta).",
      donateModalTitle: "¡Gracias por tu apoyo!",
      donateModalPrototype: "Elegido: {tier} ({price}). El enlace de pago se conectará en el siguiente paso.",
      donateModalReady: "Elegido: {tier} ({price}). Pulsa abajo para continuar.",
      donateModalGo: "Apoyar ahora",
      donateModalMail: "Escribir por correo",
      statusLoaded: "Cargado: {name} ({w}×{h}px)",
      statusSaved: "Guardado: {name} (EXIF/GPS eliminados).",
      statusDecoding: "Cargando...",
      statusErrType: "Elige una imagen (JPG, PNG, WebP o TIFF).",
      statusErrRead: "No se pudo leer la imagen.",
      imprint: "Aviso legal",
      privacy: "Privacidad",
    },
  };

  let currentLang = localStorage.getItem("app_lang") || cfg.defaultLanguage || "de";
  if (!UI_STRINGS[currentLang]) currentLang = "de";

  function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.de[key] || key;
  }

  // Original full-res source (HTMLCanvasElement) & working preview canvas
  let sourceCanvas = null;
  let previewCanvas = null;
  let currentFileName = "solargrafie";
  let originalDims = { w: 0, h: 0 };
  let compareEnabled = true;
  let comparePos = 0.5;
  let rafPending = false;

  const DEFAULT_PARAMS = {
    invert: true,
    mirror: false,
    autoContrast: true,
    rotate90: 0, // 0, 90, 180, 270
    straighten: 0, // -15 .. +15 deg
    brightness: 0, // -100 .. +100
    contrast: 18, // -100 .. +100
    gamma: 100, // 40 .. 220 (divided by 100)
    saturation: 110, // 0 .. 200 (divided by 100)
    temp: 12, // -100 .. +100 (warmth)
    red: 100, // 50 .. 150
    green: 100,
    blue: 100,
  };

  let params = { ...DEFAULT_PARAMS };

  const PRESETS = {
    classic: { ...DEFAULT_PARAMS },
    warm: {
      ...DEFAULT_PARAMS,
      contrast: 32,
      gamma: 92,
      saturation: 125,
      temp: 32,
      red: 108,
      blue: 90,
    },
    bw: {
      ...DEFAULT_PARAMS,
      contrast: 35,
      gamma: 95,
      saturation: 0,
      temp: 0,
    },
    neutral: {
      ...DEFAULT_PARAMS,
      autoContrast: false,
      contrast: 0,
      gamma: 100,
      saturation: 100,
      temp: 0,
    },
  };

  const SLIDERS = [
    ["s-straighten", "straighten", "°"],
    ["s-brightness", "brightness", ""],
    ["s-contrast", "contrast", ""],
    ["s-gamma", "gamma", "%"],
    ["s-saturation", "saturation", "%"],
    ["s-temp", "temp", ""],
    ["s-red", "red", "%"],
    ["s-green", "green", "%"],
    ["s-blue", "blue", "%"],
  ];

  function setStatus(msg, isError = false) {
    const el = document.getElementById("editor-status");
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("error", isError);
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = `${t("pageTitle")} | Solargrafie`;
    const map = {
      "ed-header-title": "pageTitle",
      "ed-header-subtitle": "subtitle",
      "nav-map-text": "navMap",
      "nav-gallery-text": "navGallery",
      "nav-editor-text": "navEditor",
      "ed-privacy-text": "privacyText",
      "ed-privacy-badge": "privacyBadge",
      "drop-title": "dropTitle",
      "drop-sub": "dropSub",
      "btn-camera-label": "btnCamera",
      "btn-pick-label": "btnPick",
      "btn-new-file-label": "btnNewFile",
      "btn-compare-label": "btnCompare",
      "btn-reset-label": "btnReset",
      "compare-tag-before": "beforeTag",
      "compare-tag-after": "afterTag",
      "sec-histogram": "secHistogram",
      "sec-presets": "secPresets",
      "preset-classic": "presetClassic",
      "preset-warm": "presetWarm",
      "preset-bw": "presetBW",
      "preset-neutral": "presetNeutral",
      "sec-basic": "secBasic",
      "btn-invert": "btnInvert",
      "btn-mirror": "btnMirror",
      "btn-auto-contrast": "btnAutoContrast",
      "btn-rot-l": "btnRotateL",
      "btn-rot-r": "btnRotateR",
      "lbl-straighten": "lblStraighten",
      "lbl-brightness": "lblExposure",
      "lbl-contrast": "lblContrast",
      "lbl-gamma": "lblGamma",
      "lbl-saturation": "lblSaturation",
      "sec-color": "secColor",
      "lbl-temp": "lblTemp",
      "lbl-red": "lblRed",
      "lbl-green": "lblGreen",
      "lbl-blue": "lblBlue",
      "sec-export": "secExport",
      "lbl-size": "lblSize",
      "opt-size-orig": "sizeOriginal",
      "btn-download-label": "btnDownload",
      "btn-donate-top-label": "btnDonateHeader",
      "donate-title": "donateTitle",
      "donate-sub": "donateSub",
      "tier-coffee-name": "tierCoffee",
      "tier-beans-name": "tierBeans",
      "tier-school-name": "tierSchool",
      "donate-hint": "donateHint",
      "donate-modal-title": "donateModalTitle",
      "footer-imprint-link": "imprint",
      "footer-privacy-link": "privacy",
    };
    for (const [id, key] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    }
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });
  }

  function syncControlsFromParams() {
    SLIDERS.forEach(([id, key, suffix]) => {
      const input = document.getElementById(id);
      const valEl = document.getElementById(`${id}-val`);
      if (input) input.value = String(params[key]);
      if (valEl) valEl.textContent = `${params[key]}${suffix}`;
    });
    document.getElementById("btn-invert").classList.toggle("ed-btn-active", params.invert);
    document.getElementById("btn-mirror").classList.toggle("ed-btn-active", params.mirror);
    document.getElementById("btn-auto-contrast").classList.toggle("ed-btn-active", params.autoContrast);
    document.getElementById("btn-compare").classList.toggle("ed-btn-active", compareEnabled);
  }

  function scaleToCanvas(imgOrCanvas, maxDim) {
    const w0 = imgOrCanvas.width;
    const h0 = imgOrCanvas.height;
    let w = w0;
    let h = h0;
    if (Math.max(w, h) > maxDim) {
      const s = maxDim / Math.max(w, h);
      w = Math.round(w * s);
      h = Math.round(h * s);
    }
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    c.getContext("2d").drawImage(imgOrCanvas, 0, 0, w, h);
    return c;
  }

  async function decodeFileToCanvas(file) {
    const isTiff = /\.tiff?$/i.test(file.name || "") || file.type === "image/tiff";
    if (isTiff) {
      if (typeof UTIF === "undefined") {
        throw new Error("TIFF decoder missing");
      }
      const buffer = await file.arrayBuffer();
      const ifds = UTIF.decode(buffer);
      if (!ifds || ifds.length === 0) throw new Error("Empty TIFF");
      UTIF.decodeImage(buffer, ifds[0]);
      const rgba = UTIF.toRGBA8(ifds[0]);
      const c = document.createElement("canvas");
      c.width = ifds[0].width;
      c.height = ifds[0].height;
      const ctx = c.getContext("2d");
      const imgData = new ImageData(new Uint8ClampedArray(rgba.buffer), c.width, c.height);
      ctx.putImageData(imgData, 0, 0);
      return c;
    }

    if (typeof createImageBitmap === "function") {
      try {
        const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
        const c = document.createElement("canvas");
        c.width = bitmap.width;
        c.height = bitmap.height;
        c.getContext("2d").drawImage(bitmap, 0, 0);
        if (typeof bitmap.close === "function") bitmap.close();
        return c;
      } catch {
        // fallback below
      }
    }

    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const c = document.createElement("canvas");
        c.width = img.naturalWidth || img.width;
        c.height = img.naturalHeight || img.height;
        c.getContext("2d").drawImage(img, 0, 0);
        resolve(c);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("Image load failed"));
      };
      img.src = url;
    });
  }

  async function handleFile(file) {
    if (!file) return;
    const isTiff = /\.tiff?$/i.test(file.name || "");
    if (!file.type.startsWith("image/") && !isTiff) {
      setStatus(t("statusErrType"), true);
      return;
    }
    setStatus(t("statusDecoding"));
    try {
      const fullCanvas = await decodeFileToCanvas(file);
      originalDims = { w: fullCanvas.width, h: fullCanvas.height };
      sourceCanvas = scaleToCanvas(fullCanvas, MAX_EXPORT_DIM);
      previewCanvas = scaleToCanvas(sourceCanvas, MAX_PREVIEW_DIM);

      const rawBase = (file.name || "solargrafie").replace(/\.[^.]+$/, "");
      currentFileName = rawBase.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 60) || "solargrafie";

      document.getElementById("editor-dropzone").classList.add("hidden");
      document.getElementById("editor-stage").classList.remove("hidden");
      document.getElementById("btn-download").disabled = false;
      document.getElementById("file-info").textContent = `${file.name} · ${originalDims.w}×${originalDims.h}px`;

      syncControlsFromParams();
      renderNow();
      setStatus(
        t("statusLoaded")
          .replace("{name}", file.name)
          .replace("{w}", String(originalDims.w))
          .replace("{h}", String(originalDims.h)),
      );
    } catch (err) {
      console.error("Decode error:", err);
      setStatus(t("statusErrRead"), true);
    }
  }

  function renderTransformed(inputCanvas, outCanvas, applyAdjustments) {
    const rad = ((params.rotate90 + params.straighten) * Math.PI) / 180;
    const rot90Odd = (params.rotate90 % 180) !== 0;
    const w = rot90Odd ? inputCanvas.height : inputCanvas.width;
    const h = rot90Odd ? inputCanvas.width : inputCanvas.height;

    outCanvas.width = w;
    outCanvas.height = h;
    const ctx = outCanvas.getContext("2d", { willReadFrequently: applyAdjustments });
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w / 2, h / 2);
    if (params.mirror) ctx.scale(-1, 1);
    ctx.rotate(rad);
    // Slight zoom when straightening so corners stay filled
    const zoom = params.straighten !== 0 ? 1 + Math.abs(params.straighten) * 0.014 : 1;
    ctx.scale(zoom, zoom);
    ctx.drawImage(inputCanvas, -inputCanvas.width / 2, -inputCanvas.height / 2);
    ctx.restore();

    if (!applyAdjustments) return null;

    const imageData = ctx.getImageData(0, 0, w, h);
    const data = imageData.data;
    const len = data.length;

    // 1. Inversion (in-place)
    if (params.invert) {
      for (let i = 0; i < len; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
    }

    // 2. Auto-contrast percentile stretch (0.5% .. 99.5%)
    let loR = 0, hiR = 255, loG = 0, hiG = 255, loB = 0, hiB = 255;
    if (params.autoContrast) {
      const hR = new Uint32Array(256);
      const hG = new Uint32Array(256);
      const hB = new Uint32Array(256);
      const stride = Math.max(1, Math.floor(len / 4 / 120000)) * 4;
      let count = 0;
      for (let i = 0; i < len; i += stride) {
        hR[data[i]]++;
        hG[data[i + 1]]++;
        hB[data[i + 2]]++;
        count++;
      }
      const pct = (hist, p) => {
        const target = count * p;
        let acc = 0;
        for (let v = 0; v < 256; v++) {
          acc += hist[v];
          if (acc >= target) return v;
        }
        return 255;
      };
      loR = pct(hR, 0.005);
      hiR = Math.max(loR + 1, pct(hR, 0.995));
      loG = pct(hG, 0.005);
      hiG = Math.max(loG + 1, pct(hG, 0.995));
      loB = pct(hB, 0.005);
      hiB = Math.max(loB + 1, pct(hB, 0.995));
    }

    const rScale = 255 / (hiR - loR);
    const gScale = 255 / (hiG - loG);
    const bScale = 255 / (hiB - loB);

    // 3. Tone, Gamma, Color balance, Warmth, Saturation
    const bright = params.brightness * 1.6;
    const cFactor = (259 * (params.contrast * 1.6 + 255)) / (255 * (259 - params.contrast * 1.6));
    const gammaInv = 1 / Math.max(0.4, params.gamma / 100);
    const sat = params.saturation / 100;
    const warmR = 1 + params.temp * 0.004;
    const warmB = 1 - params.temp * 0.004;
    const gainR = (params.red / 100) * warmR;
    const gainG = params.green / 100;
    const gainB = (params.blue / 100) * warmB;

    const histR = new Uint32Array(256);
    const histG = new Uint32Array(256);
    const histB = new Uint32Array(256);

    const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : v);

    for (let i = 0; i < len; i += 4) {
      let r = params.autoContrast ? (data[i] - loR) * rScale : data[i];
      let g = params.autoContrast ? (data[i + 1] - loG) * gScale : data[i + 1];
      let b = params.autoContrast ? (data[i + 2] - loB) * bScale : data[i + 2];

      r = r * gainR + bright;
      g = g * gainG + bright;
      b = b * gainB + bright;

      r = cFactor * (r - 128) + 128;
      g = cFactor * (g - 128) + 128;
      b = cFactor * (b - 128) + 128;

      if (gammaInv !== 1) {
        r = 255 * Math.pow(clamp(r) / 255, gammaInv);
        g = 255 * Math.pow(clamp(g) / 255, gammaInv);
        b = 255 * Math.pow(clamp(b) / 255, gammaInv);
      }

      if (sat !== 1) {
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        r = lum + (r - lum) * sat;
        g = lum + (g - lum) * sat;
        b = lum + (b - lum) * sat;
      }

      const cr = clamp(r) | 0;
      const cg = clamp(g) | 0;
      const cb = clamp(b) | 0;
      data[i] = cr;
      data[i + 1] = cg;
      data[i + 2] = cb;

      if ((i & 15) === 0) {
        histR[cr]++;
        histG[cg]++;
        histB[cb]++;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return { histR, histG, histB };
  }

  function drawHistogram(hist) {
    const c = document.getElementById("histogram-canvas");
    if (!c || !hist) return;
    const ctx = c.getContext("2d");
    const w = c.width;
    const h = c.height;
    ctx.clearRect(0, 0, w, h);

    let max = 1;
    for (let i = 2; i < 254; i++) {
      if (hist.histR[i] > max) max = hist.histR[i];
      if (hist.histG[i] > max) max = hist.histG[i];
      if (hist.histB[i] > max) max = hist.histB[i];
    }

    const drawChannel = (arr, color) => {
      ctx.beginPath();
      ctx.moveTo(0, h);
      for (let i = 0; i < 256; i++) {
        const x = (i / 255) * w;
        const y = h - Math.min(1, arr[i] / max) * (h - 4);
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
    };

    ctx.globalCompositeOperation = "lighter";
    drawChannel(hist.histR, "rgba(239, 68, 68, 0.48)");
    drawChannel(hist.histG, "rgba(34, 197, 94, 0.48)");
    drawChannel(hist.histB, "rgba(56, 189, 248, 0.52)");
    ctx.globalCompositeOperation = "source-over";
  }

  function updateCompareOverlay() {
    const overlay = document.getElementById("compare-overlay");
    const divider = document.getElementById("compare-divider");
    const tagBefore = document.getElementById("compare-tag-before");
    const tagAfter = document.getElementById("compare-tag-after");
    const afterCanvas = document.getElementById("canvas-after");
    const beforeCanvas = document.getElementById("canvas-before");

    const show = compareEnabled && Boolean(previewCanvas);
    overlay.classList.toggle("hidden", !show);
    divider.classList.toggle("hidden", !show);
    tagBefore.classList.toggle("hidden", !show);
    tagAfter.classList.toggle("hidden", !show);

    if (!show) return;
    const rect = afterCanvas.getBoundingClientRect();
    beforeCanvas.style.width = `${rect.width}px`;
    beforeCanvas.style.height = `${rect.height}px`;
    overlay.style.width = `${comparePos * 100}%`;
    divider.style.left = `${comparePos * 100}%`;
  }

  function renderNow() {
    if (!previewCanvas) return;
    const afterCanvas = document.getElementById("canvas-after");
    const beforeCanvas = document.getElementById("canvas-before");

    const hist = renderTransformed(previewCanvas, afterCanvas, true);
    renderTransformed(previewCanvas, beforeCanvas, false);
    drawHistogram(hist);
    requestAnimationFrame(updateCompareOverlay);
  }

  function scheduleRender() {
    if (rafPending) return;
    rafPending = true;
    requestAnimationFrame(() => {
      rafPending = false;
      renderNow();
    });
  }

  async function downloadResult() {
    if (!sourceCanvas) return;
    const format = document.getElementById("export-format").value || "image/webp";
    const maxDimVal = Number(document.getElementById("export-size").value) || MAX_EXPORT_DIM;
    const working = scaleToCanvas(sourceCanvas, maxDimVal);
    const outCanvas = document.createElement("canvas");
    renderTransformed(working, outCanvas, true);

    const extMap = { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" };
    const ext = extMap[format] || "webp";
    const filename = `${currentFileName}_solargrafie.${ext}`;

    outCanvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
        setStatus(t("statusSaved").replace("{name}", filename));
      },
      format,
      0.9,
    );
  }

  function openDonateModal(tierKey, price) {
    const tierName = t(tierKey);
    const body = document.getElementById("donate-modal-text");
    const goBtn = document.getElementById("donate-modal-action");
    if (DONATE_CONFIG.url) {
      body.textContent = t("donateModalReady")
        .replace("{tier}", tierName)
        .replace("{price}", price);
      goBtn.textContent = t("donateModalGo");
      goBtn.href = DONATE_CONFIG.url;
      goBtn.target = "_blank";
      goBtn.rel = "noopener noreferrer";
    } else {
      body.textContent = t("donateModalPrototype")
        .replace("{tier}", tierName)
        .replace("{price}", price);
      goBtn.textContent = t("donateModalMail");
      goBtn.href = `mailto:${DONATE_CONFIG.email}?subject=${encodeURIComponent(`Unterstützung Solargrafie: ${tierName} (${price})`)}`;
      goBtn.removeAttribute("target");
      goBtn.removeAttribute("rel");
    }
    document.getElementById("donate-modal-backdrop").classList.add("active");
  }

  function closeDonateModal() {
    document.getElementById("donate-modal-backdrop").classList.remove("active");
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!UI_STRINGS[btn.dataset.lang]) return;
        currentLang = btn.dataset.lang;
        localStorage.setItem("app_lang", currentLang);
        applyTranslations();
      });
    });

    const fileInput = document.getElementById("file-input");
    const cameraInput = document.getElementById("camera-input");
    const pickHandler = (e) => {
      const f = e.target.files && e.target.files[0];
      if (f) handleFile(f);
      e.target.value = "";
    };
    fileInput.addEventListener("change", pickHandler);
    cameraInput.addEventListener("change", pickHandler);

    document.getElementById("btn-pick").addEventListener("click", () => fileInput.click());
    document.getElementById("btn-camera").addEventListener("click", () => cameraInput.click());
    document.getElementById("btn-new-file").addEventListener("click", () => fileInput.click());

    // Drag & Drop
    const dz = document.getElementById("editor-dropzone");
    ["dragenter", "dragover"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.add("dragover");
      });
    });
    ["dragleave", "drop"].forEach((evt) => {
      dz.addEventListener(evt, (e) => {
        e.preventDefault();
        dz.classList.remove("dragover");
      });
    });
    dz.addEventListener("drop", (e) => {
      const f = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (f) handleFile(f);
    });

    // Presets
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = PRESETS[btn.dataset.preset];
        if (!p) return;
        params = { ...p, rotate90: params.rotate90, mirror: params.mirror, straighten: params.straighten };
        syncControlsFromParams();
        scheduleRender();
      });
    });

    // Toggles
    document.getElementById("btn-invert").addEventListener("click", () => {
      params.invert = !params.invert;
      syncControlsFromParams();
      scheduleRender();
    });
    document.getElementById("btn-mirror").addEventListener("click", () => {
      params.mirror = !params.mirror;
      syncControlsFromParams();
      scheduleRender();
    });
    document.getElementById("btn-auto-contrast").addEventListener("click", () => {
      params.autoContrast = !params.autoContrast;
      syncControlsFromParams();
      scheduleRender();
    });
    document.getElementById("btn-rot-l").addEventListener("click", () => {
      params.rotate90 = (params.rotate90 + 270) % 360;
      scheduleRender();
    });
    document.getElementById("btn-rot-r").addEventListener("click", () => {
      params.rotate90 = (params.rotate90 + 90) % 360;
      scheduleRender();
    });
    document.getElementById("btn-compare").addEventListener("click", () => {
      compareEnabled = !compareEnabled;
      syncControlsFromParams();
      updateCompareOverlay();
    });
    document.getElementById("btn-reset").addEventListener("click", () => {
      params = { ...DEFAULT_PARAMS };
      syncControlsFromParams();
      scheduleRender();
    });

    // Sliders
    SLIDERS.forEach(([id, key, suffix]) => {
      const input = document.getElementById(id);
      const valEl = document.getElementById(`${id}-val`);
      if (!input) return;
      input.addEventListener("input", () => {
        params[key] = Number(input.value);
        if (valEl) valEl.textContent = `${params[key]}${suffix}`;
        scheduleRender();
      });
    });

    // Before/After dragging
    const stage = document.getElementById("compare-stage");
    let draggingCompare = false;
    const setPosFromEvent = (e) => {
      const rect = stage.getBoundingClientRect();
      if (rect.width <= 0) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      comparePos = Math.max(0.02, Math.min(0.98, (clientX - rect.left) / rect.width));
      updateCompareOverlay();
    };
    stage.addEventListener("pointerdown", (e) => {
      if (!compareEnabled) return;
      draggingCompare = true;
      stage.setPointerCapture(e.pointerId);
      setPosFromEvent(e);
    });
    stage.addEventListener("pointermove", (e) => {
      if (draggingCompare) setPosFromEvent(e);
    });
    ["pointerup", "pointercancel"].forEach((evt) => {
      stage.addEventListener(evt, () => {
        draggingCompare = false;
      });
    });
    window.addEventListener("resize", () => requestAnimationFrame(updateCompareOverlay));

    // Download
    document.getElementById("btn-download").addEventListener("click", downloadResult);

    // Donate buttons
    document.getElementById("btn-donate-top").addEventListener("click", () => {
      document.getElementById("donate-section").scrollIntoView({ behavior: "smooth" });
    });
    document.querySelectorAll("[data-donate-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openDonateModal(btn.dataset.donateTier, btn.dataset.donatePrice);
      });
    });
    document.getElementById("donate-modal-close").addEventListener("click", closeDonateModal);
    document.getElementById("donate-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "donate-modal-backdrop") closeDonateModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeDonateModal();
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyTranslations();
    syncControlsFromParams();
  });
})();
