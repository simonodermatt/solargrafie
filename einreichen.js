/* =====================================================================
   Solargrafie Einreichen-Formular (moderierte Warteschlange)
   - Bilder werden lokal verkleinert (max 1200px WebP, EXIF/GPS entfernt)
   - Optional grobes Koordinaten-Fuzzing (~1 km) gegen Kameradiebstahl
   - Schreibt NUR in public.einreichungen (status = 'pending')
   ===================================================================== */

(function () {
  "use strict";

  const cfg = typeof APP_CONFIG !== "undefined" ? APP_CONFIG : {};
  const supabaseClient =
    cfg.SUPABASE_URL &&
    cfg.SUPABASE_ANON_KEY &&
    typeof supabase !== "undefined"
      ? supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY)
      : null;

  const HANDOFF_KEY = "solargrafie_editor_handoff";
  const DRAFT_KEY = "solargrafie_submit_draft";
  const MAX_IMAGE_DIM = 1200;
  const MAX_DATAURL_LEN = 690000;
  const PAGE_LOADED_AT = Date.now();

  const UI_STRINGS = {
    de: {
      pageTitle: "Standort einreichen",
      subtitle: "Mitmachen & Solargrafie teilen",
      navMap: "Karte",
      navGallery: "Galerie",
      navEditor: "Umwandler",
      navSubmit: "Einreichen",
      heroTitle: "Teile deine Solargrafie oder laufende Kamera",
      heroText: "Jede Einreichung wird vor der Veröffentlichung kurz von Eva & Simon geprüft. Deine E-Mail-Adresse bleibt privat und wird niemals öffentlich angezeigt.",
      lblTitle: "Titel / Ort *",
      phTitle: "z. B. Luzern · Reussinsel",
      lblPlaced: "Aufgestellt am",
      lblOpened: "Geöffnet am (leer lassen, wenn aktiv)",
      lblCamera: "Kamera / Dose",
      phCamera: "z. B. Aludose 0,5 L · 0,2 mm",
      lblPaper: "Fotopapier",
      phPaper: "z. B. Ilford Multigrade IV RC",
      lblOwner: "Fotograf / Name / @instagram",
      phOwner: "z. B. @meinname",
      lblEmail: "E-Mail * (privat, für Info bei Freigabe/Ablehnung)",
      errEmail: "Bitte eine gültige E-Mail-Adresse angeben (du wirst über die Freigabe oder Rückmeldung informiert).",
      phEmail: "nicht öffentlich sichtbar",
      lblMap: "Standort suchen oder auf der Karte anklicken *",
      phAddress: "Ort oder Adresse suchen (z. B. Luzern, Reussinsel)...",
      btnSearch: "Suchen",
      addrSearching: "Suche läuft...",
      addrNone: "Kein Ort gefunden – versuche einen allgemeineren Namen.",
      lblFuzz: "Standort grob runden (~1 km, empfohlen als Schutz vor Kameradiebstahl bei laufenden Kameras)",
      coordsNone: "Noch kein Standort gewählt — bitte auf die Karte tippen.",
      coordsSelected: "Gewählt: {lat}, {lng}",
      lblImage: "Foto hochladen (optional · JPG, PNG, WebP oder TIFF)",
      btnPickImg: "Bild auswählen",
      btnRemoveImg: "Entfernen",
      btnQuickInvert: "☀ Negativ umwandeln",
      btnQuickMirror: "⇄ Spiegeln",
      btnRefineEditor: "✎ Feinschliff im Umwandler",
      draftRestored: "Dein Entwurf und das bearbeitete Bild wurden übernommen!",
      imgHint: "Wird automatisch auf max. 1200 px verkleinert und EXIF-/GPS-Daten werden vor dem Senden entfernt.",
      imgFromEditor: "Bild wurde direkt aus dem Foto-Umwandler übernommen!",
      lblNote: "Notiz / Geschichte zum Bild",
      phNote: "Wetter, Besonderheiten, Ausrichtung...",
      lblConsent: "Ich bestätige, dass ich die Rechte an diesem Foto/Eintrag habe und es auf map.solargrafie.ch veröffentlicht werden darf. Mein Urheberrecht bleibt vollständig bei mir.",
      btnSubmit: "Zur Prüfung einreichen",
      btnSubmitting: "Wird gesendet...",
      btnToEditor: "Zuerst im Umwandler bearbeiten",
      errRequired: "Bitte Titel ausfüllen, Standort auf der Karte wählen und das Einverständnis bestätigen.",
      errDates: "Das Öffnungsdatum darf nicht vor dem Aufstelldatum liegen.",
      errImage: "Bild konnte nicht verarbeitet werden (oder Datei zu gross).",
      errSend: "Senden fehlgeschlagen: {msg}",
      errNoDb: "Datenbankverbindung nicht verfügbar.",
      okSent: "Vielen Dank! Deine Einreichung wurde zur Prüfung gespeichert und erscheint nach der Freigabe auf der Karte.",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    en: {
      pageTitle: "Submit Location",
      subtitle: "Contribute your solarigraph",
      navMap: "Map",
      navGallery: "Gallery",
      navEditor: "Converter",
      navSubmit: "Submit",
      heroTitle: "Share your solarigraph or active camera",
      heroText: "Every submission is reviewed by Eva & Simon before going live. Your email stays private and is never shown publicly.",
      lblTitle: "Title / Location *",
      phTitle: "e.g. Lucerne · Reuss Island",
      lblPlaced: "Placed on",
      lblOpened: "Opened on (leave empty if active)",
      lblCamera: "Camera / Can",
      phCamera: "e.g. 0.5 L tin · 0.2 mm pinhole",
      lblPaper: "Photo paper",
      phPaper: "e.g. Ilford Multigrade IV RC",
      lblOwner: "Photographer / @instagram",
      phOwner: "e.g. @myhandle",
      lblEmail: "Email * (private, for approval/status update)",
      errEmail: "Please enter a valid email address so we can notify you when your entry is live.",
      phEmail: "only visible to admins",
      lblMap: "Search location or click on the map *",
      phAddress: "Search city or address (e.g. Lucerne)...",
      btnSearch: "Search",
      addrSearching: "Searching...",
      addrNone: "No matching place found.",
      lblFuzz: "Round location (~1 km, recommended to protect active cameras from theft)",
      coordsNone: "No location selected yet — click/tap the map.",
      coordsSelected: "Selected: {lat}, {lng}",
      lblImage: "Upload photo (optional · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Choose image",
      btnRemoveImg: "Remove",
      btnQuickInvert: "☀ Invert negative",
      btnQuickMirror: "⇄ Mirror",
      btnRefineEditor: "✎ Fine-tune in converter",
      draftRestored: "Your draft and edited image have been restored!",
      imgHint: "Automatically resized to max 1200 px and stripped of EXIF/GPS data before sending.",
      imgFromEditor: "Image imported straight from the Photo Converter!",
      lblNote: "Note / story",
      phNote: "Weather, direction, special notes...",
      lblConsent: "I confirm I hold the rights to this photo/entry and allow it to be published on map.solargrafie.ch. I keep full copyright.",
      btnSubmit: "Submit for review",
      btnSubmitting: "Sending...",
      btnToEditor: "Edit in converter first",
      errRequired: "Please enter a title, choose a map location, and tick the consent box.",
      errDates: "Opening date cannot be earlier than placement date.",
      errImage: "Could not process image (or file too large).",
      errSend: "Submission failed: {msg}",
      errNoDb: "Database connection unavailable.",
      okSent: "Thank you! Your submission is queued for review and will appear on the map once approved.",
      imprint: "Imprint",
      privacy: "Privacy",
    },
    fr: {
      pageTitle: "Proposer un lieu",
      subtitle: "Partager votre solarigraphie",
      navMap: "Carte",
      navGallery: "Galerie",
      navEditor: "Convertisseur",
      navSubmit: "Proposer",
      heroTitle: "Partagez votre solarigraphie ou appareil actif",
      heroText: "Chaque soumission est vérifiée par Eva & Simon avant publication. Votre e-mail reste strictement privé.",
      lblTitle: "Titre / Lieu *",
      phTitle: "ex. Lucerne",
      lblPlaced: "Posé le",
      lblOpened: "Ouvert le (vide si actif)",
      lblCamera: "Appareil",
      phCamera: "ex. Boîte 0,5 L · 0,2 mm",
      lblPaper: "Papier photo",
      phPaper: "ex. Ilford Multigrade IV RC",
      lblOwner: "Photographe / @instagram",
      phOwner: "ex. @moncompte",
      lblEmail: "E-mail * (privé, pour notification de validation)",
      errEmail: "Veuillez saisir une adresse e-mail valide pour recevoir la notification.",
      phEmail: "visible uniquement par les admins",
      lblMap: "Cherchez un lieu ou cliquez sur la carte *",
      phAddress: "Chercher une ville ou adresse...",
      btnSearch: "Chercher",
      addrSearching: "Recherche...",
      addrNone: "Aucun lieu trouvé.",
      lblFuzz: "Arrondir la position (~1 km, recommandé pour protéger les appareils actifs)",
      coordsNone: "Aucune position choisie — touchez la carte.",
      coordsSelected: "Choisi : {lat}, {lng}",
      lblImage: "Ajouter une photo (optionnel · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Choisir une image",
      btnRemoveImg: "Retirer",
      btnQuickInvert: "☀ Inverser le négatif",
      btnQuickMirror: "⇄ Miroir",
      btnRefineEditor: "✎ Affiner dans le convertisseur",
      draftRestored: "Votre brouillon et l'image modifiée ont été repris !",
      imgHint: "Redimensionnée à 1200 px max et nettoyée des métadonnées EXIF/GPS.",
      imgFromEditor: "Image importée depuis le convertisseur !",
      lblNote: "Note / histoire",
      phNote: "Météo, orientation...",
      lblConsent: "Je confirme détenir les droits et autorise la publication sur map.solargrafie.ch.",
      btnSubmit: "Envoyer pour validation",
      btnSubmitting: "Envoi...",
      btnToEditor: "Modifier dans le convertisseur",
      errRequired: "Veuillez saisir un titre, choisir un lieu et accepter la confirmation.",
      errDates: "La date d'ouverture précède la date de pose.",
      errImage: "Impossible de traiter l'image.",
      errSend: "Échec : {msg}",
      errNoDb: "Connexion indisponible.",
      okSent: "Merci ! Votre soumission est enregistrée pour validation.",
      imprint: "Mentions légales",
      privacy: "Confidentialité",
    },
    it: {
      pageTitle: "Invia posizione",
      subtitle: "Condividi la tua solargrafia",
      navMap: "Mappa",
      navGallery: "Galleria",
      navEditor: "Convertitore",
      navSubmit: "Invia",
      heroTitle: "Condividi una solargrafia o una camera attiva",
      heroText: "Ogni invio viene controllato da Eva & Simon prima della pubblicazione. La tua email resta privata.",
      lblTitle: "Titolo / Luogo *",
      phTitle: "es. Lucerna",
      lblPlaced: "Posizionata il",
      lblOpened: "Aperta il (vuoto se attiva)",
      lblCamera: "Fotocamera",
      phCamera: "es. Lattina 0,5 L · 0,2 mm",
      lblPaper: "Carta fotografica",
      phPaper: "es. Ilford Multigrade IV RC",
      lblOwner: "Fotografo / @instagram",
      phOwner: "es. @miohandle",
      lblEmail: "Email * (privata, per avviso di approvazione)",
      errEmail: "Inserisci un indirizzo email valido per ricevere l'esito della revisione.",
      phEmail: "visibile solo agli admin",
      lblMap: "Cerca un luogo o clicca sulla mappa *",
      phAddress: "Cerca città o indirizzo...",
      btnSearch: "Cerca",
      addrSearching: "Ricerca...",
      addrNone: "Nessun luogo trovato.",
      lblFuzz: "Arrotonda posizione (~1 km, consigliato per proteggere le camere attive)",
      coordsNone: "Nessuna posizione scelta.",
      coordsSelected: "Scelta: {lat}, {lng}",
      lblImage: "Carica foto (opzionale · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Scegli immagine",
      btnRemoveImg: "Rimuovi",
      btnQuickInvert: "☀ Inverti negativo",
      btnQuickMirror: "⇄ Specchia",
      btnRefineEditor: "✎ Rifinisci nel convertitore",
      draftRestored: "Bozza e immagine modificata ripristinate!",
      imgHint: "Ridimensionata automaticamente a max 1200 px senza dati EXIF/GPS.",
      imgFromEditor: "Immagine importata dal convertitore!",
      lblNote: "Nota / storia",
      phNote: "Meteo, orientamento...",
      lblConsent: "Confermo di avere i diritti e autorizzo la pubblicazione su map.solargrafie.ch.",
      btnSubmit: "Invia per revisione",
      btnSubmitting: "Invio...",
      btnToEditor: "Modifica nel convertitore",
      errRequired: "Inserisci titolo, posizione e consenso.",
      errDates: "La data di apertura precede quella di posa.",
      errImage: "Impossibile elaborare l'immagine.",
      errSend: "Errore: {msg}",
      errNoDb: "Connessione non disponibile.",
      okSent: "Grazie! La tua proposta è in attesa di approvazione.",
      imprint: "Note legali",
      privacy: "Privacy",
    },
    uk: {
      pageTitle: "Додати локацію",
      subtitle: "Поділіться своєю солярографією",
      navMap: "Мапа",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      navSubmit: "Додати",
      heroTitle: "Поділіться солярографією або активною камерою",
      heroText: "Кожна заявка перевіряється Євою та Сімоном перед публікацією. Ваш email залишається приватним.",
      lblTitle: "Назва / Місце *",
      phTitle: "напр. Люцерн",
      lblPlaced: "Встановлено",
      lblOpened: "Відкрито (порожньо, якщо активна)",
      lblCamera: "Камера",
      phCamera: "напр. Банка 0,5 л · 0,2 мм",
      lblPaper: "Фотопапір",
      phPaper: "напр. Ilford Multigrade IV RC",
      lblOwner: "Фотограф / @instagram",
      phOwner: "напр. @myhandle",
      lblEmail: "Email * (приватно, для сповіщення про публікацію)",
      errEmail: "Вкажіть коректний email, щоб ми повідомили вас про результат перевірки.",
      phEmail: "бачать лише адміністратори",
      lblMap: "Знайдіть місце або натисніть на мапі *",
      phAddress: "Пошук міста або адреси...",
      btnSearch: "Пошук",
      addrSearching: "Пошук...",
      addrNone: "Місце не знайдено.",
      lblFuzz: "Округлити координати (~1 км, рекомендовано для захисту активних камер)",
      coordsNone: "Місце ще не вибрано — натисніть на мапу.",
      coordsSelected: "Вибрано: {lat}, {lng}",
      lblImage: "Фото (необов'язково · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Обрати фото",
      btnRemoveImg: "Видалити",
      btnQuickInvert: "☀ Інвертувати негатив",
      btnQuickMirror: "⇄ Віддзеркалити",
      btnRefineEditor: "✎ Доопрацювати в конвертері",
      draftRestored: "Чернетку та оброблене фото відновлено!",
      imgHint: "Автоматично зменшується до 1200 px без EXIF/GPS.",
      imgFromEditor: "Фото перенесено з конвертера!",
      lblNote: "Нотатка / історія",
      phNote: "Погода, напрямок...",
      lblConsent: "Підтверджую авторські права та дозволяю публікацію на map.solargrafie.ch.",
      btnSubmit: "Надіслати на перевірку",
      btnSubmitting: "Надсилання...",
      btnToEditor: "Спочатку обробити в конвертері",
      errRequired: "Вкажіть назву, місце на мапі та підтвердіть згоду.",
      errDates: "Дата відкриття раніше дати встановлення.",
      errImage: "Не вдалося обробити зображення.",
      errSend: "Помилка: {msg}",
      errNoDb: "База недоступна.",
      okSent: "Дякуємо! Заявку збережено для перевірки.",
      imprint: "Імпринт",
      privacy: "Конфіденційність",
    },
    ru: {
      pageTitle: "Добавить точку",
      subtitle: "Поделитесь своей солярографией",
      navMap: "Карта",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      navSubmit: "Добавить",
      heroTitle: "Поделитесь солярографией или активной камерой",
      heroText: "Каждая заявка проверяется Евой и Симоном перед публикацией. Ваш email остаётся приватным.",
      lblTitle: "Название / Место *",
      phTitle: "напр. Люцерн",
      lblPlaced: "Установлена",
      lblOpened: "Открыта (пусто, если активна)",
      lblCamera: "Камера",
      phCamera: "напр. Банка 0,5 л · 0,2 мм",
      lblPaper: "Фотобумага",
      phPaper: "напр. Ilford Multigrade IV RC",
      lblOwner: "Фотограф / @instagram",
      phOwner: "напр. @myhandle",
      lblEmail: "Email * (приватно, для уведомления о публикации)",
      errEmail: "Укажите корректный email, чтобы мы сообщили вам о результате проверки.",
      phEmail: "виден только администраторам",
      lblMap: "Найдите место или нажмите на карте *",
      phAddress: "Поиск города или адреса...",
      btnSearch: "Найти",
      addrSearching: "Поиск...",
      addrNone: "Место не найдено.",
      lblFuzz: "Округлить координаты (~1 км, рекомендуется для защиты активных камер)",
      coordsNone: "Точка ещё не выбрана — нажмите на карту.",
      coordsSelected: "Выбрано: {lat}, {lng}",
      lblImage: "Фото (необязательно · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Выбрать фото",
      btnRemoveImg: "Удалить",
      btnQuickInvert: "☀ Инвертировать негатив",
      btnQuickMirror: "⇄ Отразить",
      btnRefineEditor: "✎ Доработать в конвертере",
      draftRestored: "Черновик и обработанное фото восстановлены!",
      imgHint: "Автоматически сжимается до 1200 px без EXIF/GPS.",
      imgFromEditor: "Фото перенесено из конвертера!",
      lblNote: "Заметка / история",
      phNote: "Погода, направление...",
      lblConsent: "Подтверждаю права на снимок и разрешаю публикацию на map.solargrafie.ch.",
      btnSubmit: "Отправить на проверку",
      btnSubmitting: "Отправка...",
      btnToEditor: "Сначала обработать в конвертере",
      errRequired: "Укажите название, точку на карте и подтвердите согласие.",
      errDates: "Дата открытия раньше даты установки.",
      errImage: "Не удалось обработать изображение.",
      errSend: "Ошибка: {msg}",
      errNoDb: "База недоступна.",
      okSent: "Спасибо! Заявка отправлена на проверку.",
      imprint: "Выходные данные",
      privacy: "Конфиденциальность",
    },
    es: {
      pageTitle: "Enviar ubicación",
      subtitle: "Comparte tu solargrafía",
      navMap: "Mapa",
      navGallery: "Galería",
      navEditor: "Conversor",
      navSubmit: "Enviar",
      heroTitle: "Comparte tu solargrafía o cámara activa",
      heroText: "Eva y Simon revisan cada envío antes de publicarlo. Tu correo permanece privado.",
      lblTitle: "Título / Lugar *",
      phTitle: "p. ej. Lucerna",
      lblPlaced: "Colocada el",
      lblOpened: "Abierta el (vacío si sigue activa)",
      lblCamera: "Cámara",
      phCamera: "p. ej. Lata 0,5 L · 0,2 mm",
      lblPaper: "Papel fotográfico",
      phPaper: "p. ej. Ilford Multigrade IV RC",
      lblOwner: "Fotógrafo / @instagram",
      phOwner: "p. ej. @usuario",
      lblEmail: "Correo * (privado, para avisarte al publicar)",
      errEmail: "Introduce un correo electrónico válido para notificarte el resultado.",
      phEmail: "solo visible para admins",
      lblMap: "Busca un lugar o toca el mapa *",
      phAddress: "Buscar ciudad o dirección...",
      btnSearch: "Buscar",
      addrSearching: "Buscando...",
      addrNone: "No se encontró ningún lugar.",
      lblFuzz: "Redondear coordenadas (~1 km, recomendado para proteger cámaras activas)",
      coordsNone: "Sin ubicación — toca el mapa.",
      coordsSelected: "Elegida: {lat}, {lng}",
      lblImage: "Foto (opcional · JPG, PNG, WebP, TIFF)",
      btnPickImg: "Elegir imagen",
      btnRemoveImg: "Quitar",
      btnQuickInvert: "☀ Invertir negativo",
      btnQuickMirror: "⇄ Espejo",
      btnRefineEditor: "✎ Ajustar en conversor",
      draftRestored: "¡Borrador e imagen editada restaurados!",
      imgHint: "Redimensionada automáticamente a máx. 1200 px sin datos EXIF/GPS.",
      imgFromEditor: "¡Imagen importada desde el conversor!",
      lblNote: "Nota / historia",
      phNote: "Clima, orientación...",
      lblConsent: "Confirmo que tengo los derechos y autorizo su publicación en map.solargrafie.ch.",
      btnSubmit: "Enviar para revisión",
      btnSubmitting: "Enviando...",
      btnToEditor: "Editar en el conversor",
      errRequired: "Introduce título, ubicación y marca el consentimiento.",
      errDates: "La fecha de apertura es anterior a la de colocación.",
      errImage: "No se pudo procesar la imagen.",
      errSend: "Error: {msg}",
      errNoDb: "Conexión no disponible.",
      okSent: "¡Gracias! Tu envío está en revisión.",
      imprint: "Aviso legal",
      privacy: "Privacidad",
    },
  };

  let currentLang = localStorage.getItem("app_lang") || cfg.defaultLanguage || "de";
  if (!UI_STRINGS[currentLang]) currentLang = "de";

  let map = null;
  let marker = null;
  let selectedLatLng = null;
  let preparedDataUrl = null;
  let rawUploadDataUrl = null;
  let quickInvertOn = false;
  let quickMirrorOn = false;

  function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.de[key] || key;
  }

  function setStatus(msg, kind = "ok") {
    const el = document.getElementById("submit-status");
    if (!el) return;
    el.textContent = msg;
    el.className = `submit-status ${kind}`;
    el.classList.remove("hidden");
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;
    document.title = `${t("pageTitle")} | Solargrafie`;
    const mapTxt = {
      "sub-header-title": "pageTitle",
      "sub-header-subtitle": "subtitle",
      "nav-map-text": "navMap",
      "nav-gallery-text": "navGallery",
      "nav-editor-text": "navEditor",
      "nav-submit-text": "navSubmit",
      "hero-title": "heroTitle",
      "hero-text": "heroText",
      "lbl-title": "lblTitle",
      "lbl-placed": "lblPlaced",
      "lbl-opened": "lblOpened",
      "lbl-camera": "lblCamera",
      "lbl-paper": "lblPaper",
      "lbl-owner": "lblOwner",
      "lbl-email": "lblEmail",
      "lbl-map": "lblMap",
      "btn-search-address": "btnSearch",
      "lbl-fuzz": "lblFuzz",
      "lbl-image": "lblImage",
      "btn-pick-img": "btnPickImg",
      "btn-remove-img": "btnRemoveImg",
      "btn-quick-invert": "btnQuickInvert",
      "btn-quick-mirror": "btnQuickMirror",
      "btn-refine-editor": "btnRefineEditor",
      "img-hint": "imgHint",
      "lbl-note": "lblNote",
      "lbl-consent": "lblConsent",
      "btn-submit-text": "btnSubmit",
      "btn-to-editor": "btnToEditor",
      "footer-imprint-link": "imprint",
      "footer-privacy-link": "privacy",
    };
    for (const [id, key] of Object.entries(mapTxt)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    }
    const ph = {
      "f-title": "phTitle",
      "f-camera": "phCamera",
      "f-paper": "phPaper",
      "f-owner": "phOwner",
      "f-email": "phEmail",
      "f-address": "phAddress",
      "f-note": "phNote",
    };
    for (const [id, key] of Object.entries(ph)) {
      const el = document.getElementById(id);
      if (el) el.placeholder = t(key);
    }
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === currentLang);
    });
    updateCoordsDisplay();
  }

  function updateCoordsDisplay() {
    const el = document.getElementById("coords-display");
    if (!el) return;
    if (!selectedLatLng) {
      el.textContent = t("coordsNone");
      return;
    }
    const fuzz = document.getElementById("f-fuzz").checked;
    const lat = fuzz ? Math.round(selectedLatLng.lat * 100) / 100 : selectedLatLng.lat;
    const lng = fuzz ? Math.round(selectedLatLng.lng * 100) / 100 : selectedLatLng.lng;
    el.textContent = t("coordsSelected")
      .replace("{lat}", lat.toFixed(fuzz ? 2 : 5))
      .replace("{lng}", lng.toFixed(fuzz ? 2 : 5));
  }

  function initMap() {
    if (typeof L === "undefined") return;
    map = L.map("picker-map").setView([46.8182, 8.2275], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18,
    }).addTo(map);

    map.on("click", (e) => {
      setSelectedLocation(e.latlng.lat, e.latlng.lng);
    });
  }

  function setSelectedLocation(lat, lng, zoom) {
    selectedLatLng = { lat: Number(lat), lng: Number(lng) };
    if (!marker) {
      marker = L.marker([selectedLatLng.lat, selectedLatLng.lng]).addTo(map);
    } else {
      marker.setLatLng([selectedLatLng.lat, selectedLatLng.lng]);
    }
    if (zoom && map) {
      map.setView([selectedLatLng.lat, selectedLatLng.lng], zoom);
    }
    updateCoordsDisplay();
  }

  async function searchAddress() {
    const input = document.getElementById("f-address");
    const box = document.getElementById("address-results");
    const query = (input.value || "").trim();
    if (!query || !box) return;

    box.classList.remove("hidden");
    box.innerHTML = "";
    const loading = document.createElement("div");
    loading.className = "address-result-item";
    loading.textContent = t("addrSearching");
    box.appendChild(loading);

    try {
      const url = `https://nominatim.openstreetmap.org/search?format=json&limit=5&accept-language=${encodeURIComponent(currentLang)}&q=${encodeURIComponent(query)}`;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const results = await res.json();
      box.innerHTML = "";

      if (!Array.isArray(results) || results.length === 0) {
        const empty = document.createElement("div");
        empty.className = "address-result-item";
        empty.textContent = t("addrNone");
        box.appendChild(empty);
        return;
      }

      results.forEach((item) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "address-result-item";
        btn.textContent = item.display_name;
        btn.addEventListener("click", () => {
          setSelectedLocation(parseFloat(item.lat), parseFloat(item.lon), 13);
          const titleEl = document.getElementById("f-title");
          if (titleEl && !titleEl.value.trim()) {
            titleEl.value = String(item.display_name).split(",")[0].slice(0, 120);
          }
          box.classList.add("hidden");
        });
        box.appendChild(btn);
      });
    } catch (err) {
      console.error("Adresssuche fehlgeschlagen:", err);
      box.innerHTML = "";
      const errEl = document.createElement("div");
      errEl.className = "address-result-item";
      errEl.textContent = t("addrNone");
      box.appendChild(errEl);
    }
  }

  async function compressToWebPDataUrl(file) {
    const isTiff = /\.tiff?$/i.test(file.name || "") || file.type === "image/tiff";
    let srcCanvas;

    if (isTiff && typeof UTIF !== "undefined") {
      const buf = await file.arrayBuffer();
      const ifds = UTIF.decode(buf);
      if (!ifds || !ifds.length) throw new Error("Empty TIFF");
      UTIF.decodeImage(buf, ifds[0]);
      const rgba = UTIF.toRGBA8(ifds[0]);
      srcCanvas = document.createElement("canvas");
      srcCanvas.width = ifds[0].width;
      srcCanvas.height = ifds[0].height;
      srcCanvas.getContext("2d").putImageData(
        new ImageData(new Uint8ClampedArray(rgba.buffer), srcCanvas.width, srcCanvas.height),
        0,
        0,
      );
    } else if (typeof createImageBitmap === "function") {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      srcCanvas = document.createElement("canvas");
      srcCanvas.width = bmp.width;
      srcCanvas.height = bmp.height;
      srcCanvas.getContext("2d").drawImage(bmp, 0, 0);
      if (typeof bmp.close === "function") bmp.close();
    } else {
      srcCanvas = await new Promise((resolve, reject) => {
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

    let maxDim = MAX_IMAGE_DIM;
    let quality = 0.78;
    for (let attempt = 0; attempt < 5; attempt++) {
      let w = srcCanvas.width;
      let h = srcCanvas.height;
      if (Math.max(w, h) > maxDim) {
        const s = maxDim / Math.max(w, h);
        w = Math.round(w * s);
        h = Math.round(h * s);
      }
      const out = document.createElement("canvas");
      out.width = w;
      out.height = h;
      out.getContext("2d").drawImage(srcCanvas, 0, 0, w, h);
      const dataUrl = out.toDataURL("image/webp", quality);
      if (dataUrl.startsWith("data:image/webp;base64,") && dataUrl.length <= MAX_DATAURL_LEN) {
        return dataUrl;
      }
      maxDim = Math.round(maxDim * 0.8);
      quality = Math.max(0.45, quality - 0.1);
    }
    throw new Error("Image too large");
  }

  function updateImageButtons() {
    const hasImg = Boolean(preparedDataUrl);
    document.getElementById("btn-remove-img").classList.toggle("hidden", !hasImg);
    document.getElementById("btn-quick-invert").classList.toggle("hidden", !hasImg);
    document.getElementById("btn-quick-mirror").classList.toggle("hidden", !hasImg);
    document.getElementById("btn-refine-editor").classList.toggle("hidden", !hasImg);
    document.getElementById("btn-to-editor").classList.toggle("hidden", hasImg);

    const invBtn = document.getElementById("btn-quick-invert");
    const mirBtn = document.getElementById("btn-quick-mirror");
    invBtn.classList.toggle("submit-btn-primary", quickInvertOn);
    mirBtn.classList.toggle("submit-btn-primary", quickMirrorOn);
  }

  function showPreview(dataUrl, keepRaw = false) {
    preparedDataUrl = dataUrl;
    if (!keepRaw) {
      rawUploadDataUrl = dataUrl;
      quickInvertOn = false;
      quickMirrorOn = false;
    }
    const img = document.getElementById("upload-preview");
    img.src = dataUrl;
    img.classList.remove("hidden");
    updateImageButtons();
  }

  function clearPreview() {
    preparedDataUrl = null;
    rawUploadDataUrl = null;
    quickInvertOn = false;
    quickMirrorOn = false;
    const img = document.getElementById("upload-preview");
    img.src = "";
    img.classList.add("hidden");
    updateImageButtons();
  }

  function applyQuickTransform() {
    if (!rawUploadDataUrl) return;
    if (!quickInvertOn && !quickMirrorOn) {
      showPreview(rawUploadDataUrl, true);
      return;
    }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = img.naturalWidth || img.width;
      c.height = img.naturalHeight || img.height;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      if (quickMirrorOn) {
        ctx.translate(c.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(img, 0, 0);
      if (quickInvertOn) {
        const imd = ctx.getImageData(0, 0, c.width, c.height);
        const d = imd.data;
        const hR = new Uint32Array(256);
        const hG = new Uint32Array(256);
        const hB = new Uint32Array(256);
        for (let i = 0; i < d.length; i += 4) {
          d[i] = 255 - d[i];
          d[i + 1] = 255 - d[i + 1];
          d[i + 2] = 255 - d[i + 2];
          if ((i & 15) === 0) {
            hR[d[i]]++;
            hG[d[i + 1]]++;
            hB[d[i + 2]]++;
          }
        }
        const total = d.length / 16;
        const pct = (hist, p) => {
          const tgt = total * p;
          let acc = 0;
          for (let v = 0; v < 256; v++) {
            acc += hist[v];
            if (acc >= tgt) return v;
          }
          return 255;
        };
        const loR = pct(hR, 0.005), hiR = Math.max(loR + 1, pct(hR, 0.995));
        const loG = pct(hG, 0.005), hiG = Math.max(loG + 1, pct(hG, 0.995));
        const loB = pct(hB, 0.005), hiB = Math.max(loB + 1, pct(hB, 0.995));
        const sR = 255 / (hiR - loR), sG = 255 / (hiG - loG), sB = 255 / (hiB - loB);
        for (let i = 0; i < d.length; i += 4) {
          d[i] = Math.max(0, Math.min(255, (d[i] - loR) * sR));
          d[i + 1] = Math.max(0, Math.min(255, (d[i + 1] - loG) * sG));
          d[i + 2] = Math.max(0, Math.min(255, (d[i + 2] - loB) * sB));
        }
        ctx.putImageData(imd, 0, 0);
      }
      const nextUrl = c.toDataURL("image/webp", 0.78);
      if (nextUrl.startsWith("data:image/webp;base64,")) {
        showPreview(nextUrl, true);
      }
    };
    img.src = rawUploadDataUrl;
  }

  function saveDraftAndOpenEditor() {
    try {
      const draft = {
        titel: document.getElementById("f-title").value,
        placed: document.getElementById("f-placed").value,
        opened: document.getElementById("f-opened").value,
        kamera: document.getElementById("f-camera").value,
        fotopapier: document.getElementById("f-paper").value,
        owner: document.getElementById("f-owner").value,
        email: document.getElementById("f-email").value,
        notiz: document.getElementById("f-note").value,
        fuzz: document.getElementById("f-fuzz").checked,
        consent: document.getElementById("f-consent").checked,
        lat: selectedLatLng ? selectedLatLng.lat : null,
        lng: selectedLatLng ? selectedLatLng.lng : null,
        // Rohes Bild übergeben, falls noch nicht manuell im Editor bearbeitet (sonst aktuelles)
        imageData: rawUploadDataUrl || preparedDataUrl || null,
      };
      sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch (err) {
      console.warn("Draft save failed:", err);
    }
    window.location.href = "editor.html?from=submit";
  }

  function restoreDraftIfAny() {
    let restored = false;
    try {
      const rawDraft = sessionStorage.getItem(DRAFT_KEY);
      if (rawDraft) {
        const d = JSON.parse(rawDraft);
        if (d.titel) document.getElementById("f-title").value = d.titel;
        if (d.placed) document.getElementById("f-placed").value = d.placed;
        if (d.opened) document.getElementById("f-opened").value = d.opened;
        if (d.kamera) document.getElementById("f-camera").value = d.kamera;
        if (d.fotopapier) document.getElementById("f-paper").value = d.fotopapier;
        if (d.owner) document.getElementById("f-owner").value = d.owner;
        if (d.email) document.getElementById("f-email").value = d.email;
        if (d.notiz) document.getElementById("f-note").value = d.notiz;
        if (typeof d.fuzz === "boolean") document.getElementById("f-fuzz").checked = d.fuzz;
        if (typeof d.consent === "boolean") document.getElementById("f-consent").checked = d.consent;
        if (Number.isFinite(d.lat) && Number.isFinite(d.lng)) {
          setSelectedLocation(d.lat, d.lng, 12);
        }
        if (d.imageData && d.imageData.startsWith("data:image/webp;base64,")) {
          showPreview(d.imageData);
        }
        restored = true;
      }
    } catch {
      // ignore invalid draft
    }

    try {
      const handoff = sessionStorage.getItem(HANDOFF_KEY);
      if (handoff && handoff.startsWith("data:image/webp;base64,") && handoff.length <= MAX_DATAURL_LEN) {
        showPreview(handoff);
        sessionStorage.removeItem(HANDOFF_KEY);
        setStatus(restored ? t("draftRestored") : t("imgFromEditor"), "ok");
      }
    } catch {
      // ignore storage errors
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const hp = document.getElementById("f-website").value;
    if (hp) {
      // Honeypot ausgefüllt -> still so tun als wäre es gesendet
      setStatus(t("okSent"), "ok");
      return;
    }
    if (Date.now() - PAGE_LOADED_AT < 2000) {
      return;
    }

    const titel = document.getElementById("f-title").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const consent = document.getElementById("f-consent").checked;
    if (!titel || titel.length < 2 || !selectedLatLng || !consent) {
      setStatus(t("errRequired"), "err");
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus(t("errEmail"), "err");
      document.getElementById("f-email").focus();
      return;
    }

    const placed = document.getElementById("f-placed").value || null;
    const opened = document.getElementById("f-opened").value || null;
    if (placed && opened && opened < placed) {
      setStatus(t("errDates"), "err");
      return;
    }

    if (!supabaseClient) {
      setStatus(t("errNoDb"), "err");
      return;
    }

    const fuzz = document.getElementById("f-fuzz").checked;
    const lat = fuzz ? Math.round(selectedLatLng.lat * 100) / 100 : Number(selectedLatLng.lat.toFixed(6));
    const lng = fuzz ? Math.round(selectedLatLng.lng * 100) / 100 : Number(selectedLatLng.lng.toFixed(6));

    const payload = {
      titel,
      lat,
      lng,
      coords_fuzzed: fuzz,
      placed,
      opened,
      kamera: document.getElementById("f-camera").value.trim() || null,
      fotopapier: document.getElementById("f-paper").value.trim() || null,
      owner_name: document.getElementById("f-owner").value.trim() || null,
      submitter_email: email,
      notiz: document.getElementById("f-note").value.trim() || null,
      bild_data: preparedDataUrl,
      consent_copyright: true,
    };

    const btn = document.getElementById("btn-submit");
    const btnText = document.getElementById("btn-submit-text");
    btn.disabled = true;
    btnText.textContent = t("btnSubmitting");

    try {
      const { error } = await supabaseClient.from("einreichungen").insert(payload);
      if (error) throw error;

      setStatus(t("okSent"), "ok");
      try {
        sessionStorage.removeItem(DRAFT_KEY);
        sessionStorage.removeItem(HANDOFF_KEY);
      } catch {
        // ignore
      }
      document.getElementById("submit-form").reset();
      clearPreview();
      selectedLatLng = null;
      if (marker) {
        map.removeLayer(marker);
        marker = null;
      }
      updateCoordsDisplay();
    } catch (err) {
      console.error("Einreichung fehlgeschlagen:", err);
      setStatus(t("errSend").replace("{msg}", err.message || "Error"), "err");
    } finally {
      btn.disabled = false;
      btnText.textContent = t("btnSubmit");
    }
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

    document.getElementById("f-fuzz").addEventListener("change", updateCoordsDisplay);
    document.getElementById("btn-search-address").addEventListener("click", searchAddress);
    document.getElementById("f-address").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchAddress();
      }
    });

    const fileInput = document.getElementById("f-image");
    document.getElementById("btn-pick-img").addEventListener("click", () => fileInput.click());
    document.getElementById("btn-remove-img").addEventListener("click", () => {
      fileInput.value = "";
      clearPreview();
    });
    document.getElementById("btn-quick-invert").addEventListener("click", () => {
      quickInvertOn = !quickInvertOn;
      applyQuickTransform();
    });
    document.getElementById("btn-quick-mirror").addEventListener("click", () => {
      quickMirrorOn = !quickMirrorOn;
      applyQuickTransform();
    });
    document.getElementById("btn-refine-editor").addEventListener("click", saveDraftAndOpenEditor);

    fileInput.addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const dataUrl = await compressToWebPDataUrl(file);
        showPreview(dataUrl);
      } catch (err) {
        console.error(err);
        setStatus(t("errImage"), "err");
      }
      e.target.value = "";
    });

    document.getElementById("submit-form").addEventListener("submit", handleSubmit);
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyTranslations();
    initMap();
    restoreDraftIfAny();
  });
})();
