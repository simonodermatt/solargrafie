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
      lblEmail: "E-Mail (optional, nur für Rückfragen)",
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
      lblEmail: "Email (optional, private)",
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
      lblEmail: "E-mail (optionnel, privé)",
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
      lblEmail: "Email (opzionale, privata)",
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
      lblEmail: "Email (необов'язково, приватно)",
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
      lblEmail: "Email (необязательно, приватно)",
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
      lblEmail: "Correo (opcional, privado)",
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

  function showPreview(dataUrl) {
    preparedDataUrl = dataUrl;
    const img = document.getElementById("upload-preview");
    img.src = dataUrl;
    img.classList.remove("hidden");
    document.getElementById("btn-remove-img").classList.remove("hidden");
  }

  function clearPreview() {
    preparedDataUrl = null;
    const img = document.getElementById("upload-preview");
    img.src = "";
    img.classList.add("hidden");
    document.getElementById("btn-remove-img").classList.add("hidden");
  }

  function checkEditorHandoff() {
    try {
      const dataUrl = sessionStorage.getItem(HANDOFF_KEY);
      if (dataUrl && dataUrl.startsWith("data:image/webp;base64,") && dataUrl.length <= MAX_DATAURL_LEN) {
        showPreview(dataUrl);
        sessionStorage.removeItem(HANDOFF_KEY);
        setStatus(t("imgFromEditor"), "ok");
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
    const consent = document.getElementById("f-consent").checked;
    if (!titel || titel.length < 2 || !selectedLatLng || !consent) {
      setStatus(t("errRequired"), "err");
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
      submitter_email: document.getElementById("f-email").value.trim() || null,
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
    checkEditorHandoff();
  });
})();
