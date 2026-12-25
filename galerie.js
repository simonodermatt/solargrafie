/* =====================================================================
   Solargrafie Fotogalerie — öffentliche Ansicht (ohne email-Spalte)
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

  // Identische öffentliche Spaltenliste wie auf der Karte (ohne "email")
  const PUBLIC_SOLARGRAFIE_COLUMNS = [
    "id",
    "zeitstempel",
    "titel",
    "lat",
    "lng",
    "status",
    "placed",
    "opened",
    "comment_status",
    "bild_url",
    "google_fotos_url",
    "externe_id",
    "kamera",
    "fotopapier",
    "owner",
    "bild_haupt",
    "bild_doku",
    "bild_raw",
    "bild_thumbnail",
    "tage_belichtung",
    "tage_verdeckt",
    "sichtbare_boegen",
    "sonnenhoehe_max",
    "sonnenhoehe_min",
  ].join(",");

  const UI_STRINGS = {
    de: {
      pageTitle: "Solargrafie Galerie",
      subtitle: "Analoge Langzeitbelichtungen weltweit",
      navMap: "Karte",
      navGallery: "Galerie",
      navEditor: "Umwandler",
      navSubmit: "Einreichen",
      ctaTitle: "Dein Bild fehlt hier?",
      ctaSub: "Solargrafie oder laufende Kamera direkt zur Prüfung einreichen.",
      heroBadge: "Highlight · Längste Belichtung",
      heroEyebrow: "Ausgewähltes Werk",
      showOnMap: "Auf der Karte zeigen",
      openDetails: "Details ansehen",
      kpiPhotos: "Bilder",
      kpiDays: "Belichtungstage",
      kpiRegions: "Regionen",
      searchPlaceholder: "Suche nach Titel, Kamera, Papier, Fotograf...",
      allCountries: "Alle Länder",
      allYears: "Alle Jahre",
      allStatus: "Alle Status",
      statusCompleted: "Fertige Bilder",
      statusActive: "Laufende Kameras",
      sortNewest: "Neueste zuerst",
      sortLongest: "Längste Belichtung",
      sortArcs: "Meiste Sonnenbögen",
      sortOldest: "Älteste zuerst",
      sortRandom: "Zufällig entdecken",
      resetFilters: "Filter zurücksetzen",
      resultsOne: "1 Eintrag",
      resultsMany: "{n} Einträge",
      dayOne: "Tag",
      daysShort: "Tage",
      arcOne: "Bogen",
      arcsShort: "Bögen",
      cloudyShort: "bewölkt",
      badgeCompleted: "Abgeschlossen",
      badgeActive: "Laufend",
      noImage: "Noch kein Bild",
      loading: "Solargrafien werden geladen...",
      emptyTitle: "Keine passenden Solargrafien gefunden",
      emptyText: "Passe deine Filter oder den Suchbegriff an.",
      errorTitle: "Daten konnten nicht geladen werden",
      errorText: "Bitte versuche es später erneut.",
      labelWindow: "Zeitfenster",
      labelExposure: "Belichtungsdauer",
      labelArcs: "Sonnenbahnen",
      labelCamera: "Kamera",
      labelPaper: "Fotopapier",
      labelSunHeight: "Sonnenhöhe",
      labelOwner: "Fotograf / Team",
      labelCoords: "Koordinaten",
      labelNote: "Kuratoren-Notiz",
      imgMain: "Hauptbild",
      imgDoku: "Doku",
      imgRaw: "Rohscan",
      fullscreen: "Vollbild",
      mapShort: "Karte",
      imprint: "Impressum",
      privacy: "Datenschutz",
    },
    en: {
      pageTitle: "Solargrafie Gallery",
      subtitle: "Analog long exposures worldwide",
      navMap: "Map",
      navGallery: "Gallery",
      navEditor: "Converter",
      navSubmit: "Submit",
      ctaTitle: "Missing your photo here?",
      ctaSub: "Submit your solarigraph or active camera for review.",
      heroBadge: "Highlight · Longest exposure",
      heroEyebrow: "Featured work",
      showOnMap: "Show on map",
      openDetails: "View details",
      kpiPhotos: "Photos",
      kpiDays: "Exposure days",
      kpiRegions: "Regions",
      searchPlaceholder: "Search title, camera, paper, photographer...",
      allCountries: "All countries",
      allYears: "All years",
      allStatus: "All statuses",
      statusCompleted: "Completed photos",
      statusActive: "Active cameras",
      sortNewest: "Newest first",
      sortLongest: "Longest exposure",
      sortArcs: "Most sun arcs",
      sortOldest: "Oldest first",
      sortRandom: "Random discovery",
      resetFilters: "Reset filters",
      resultsOne: "1 entry",
      resultsMany: "{n} entries",
      dayOne: "day",
      daysShort: "days",
      arcOne: "arc",
      arcsShort: "arcs",
      cloudyShort: "cloudy",
      badgeCompleted: "Completed",
      badgeActive: "Active",
      noImage: "No image yet",
      loading: "Loading solarigraphs...",
      emptyTitle: "No matching solarigraphs found",
      emptyText: "Try adjusting your filters or search query.",
      errorTitle: "Could not load data",
      errorText: "Please try again later.",
      labelWindow: "Time window",
      labelExposure: "Exposure",
      labelArcs: "Sun paths",
      labelCamera: "Camera",
      labelPaper: "Photo paper",
      labelSunHeight: "Sun altitude",
      labelOwner: "Photographer / Team",
      labelCoords: "Coordinates",
      labelNote: "Curator note",
      imgMain: "Main",
      imgDoku: "Setup",
      imgRaw: "Raw scan",
      fullscreen: "Fullscreen",
      mapShort: "Map",
      imprint: "Imprint",
      privacy: "Privacy",
    },
    fr: {
      pageTitle: "Galerie Solargrafie",
      subtitle: "Longues expositions analogiques",
      navMap: "Carte",
      navGallery: "Galerie",
      navEditor: "Convertisseur",
      navSubmit: "Proposer",
      ctaTitle: "Votre photo manque ici ?",
      ctaSub: "Proposez votre solarigraphie ou appareil actif.",
      heroBadge: "À la une · Plus longue pose",
      heroEyebrow: "Œuvre mise en avant",
      showOnMap: "Voir sur la carte",
      openDetails: "Voir les détails",
      kpiPhotos: "Images",
      kpiDays: "Jours d'exposition",
      kpiRegions: "Régions",
      searchPlaceholder: "Rechercher titre, appareil, papier, auteur...",
      allCountries: "Tous les pays",
      allYears: "Toutes les années",
      allStatus: "Tous les statuts",
      statusCompleted: "Images terminées",
      statusActive: "Appareils actifs",
      sortNewest: "Plus récentes",
      sortLongest: "Plus longue exposition",
      sortArcs: "Plus d'arcs solaires",
      sortOldest: "Plus anciennes",
      sortRandom: "Aléatoire",
      resetFilters: "Réinitialiser",
      resultsOne: "1 entrée",
      resultsMany: "{n} entrées",
      daysShort: "jours",
      arcsShort: "arcs",
      cloudyShort: "nuageux",
      badgeCompleted: "Terminée",
      badgeActive: "En cours",
      noImage: "Pas encore d'image",
      loading: "Chargement des solarigraphies...",
      emptyTitle: "Aucune solarigraphie trouvée",
      emptyText: "Essayez de modifier vos filtres.",
      errorTitle: "Impossible de charger les données",
      errorText: "Veuillez réessayer plus tard.",
      labelWindow: "Période",
      labelExposure: "Durée",
      labelArcs: "Arcs solaires",
      labelCamera: "Appareil",
      labelPaper: "Papier photo",
      labelSunHeight: "Hauteur du soleil",
      labelOwner: "Photographe / Équipe",
      labelCoords: "Coordonnées",
      labelNote: "Note de curation",
      imgMain: "Principale",
      imgDoku: "Installation",
      imgRaw: "Scan brut",
      fullscreen: "Plein écran",
      mapShort: "Carte",
      imprint: "Mentions légales",
      privacy: "Confidentialité",
    },
    it: {
      pageTitle: "Galleria Solargrafie",
      subtitle: "Lunghe esposizioni analogiche",
      navMap: "Mappa",
      navGallery: "Galleria",
      navEditor: "Convertitore",
      navSubmit: "Invia",
      ctaTitle: "Manca la tua foto qui?",
      ctaSub: "Invia la tua solargrafia o camera attiva per la revisione.",
      heroBadge: "In evidenza · Posa più lunga",
      heroEyebrow: "Opera selezionata",
      showOnMap: "Mostra sulla mappa",
      openDetails: "Vedi dettagli",
      kpiPhotos: "Foto",
      kpiDays: "Giorni di posa",
      kpiRegions: "Regioni",
      searchPlaceholder: "Cerca titolo, fotocamera, carta, autore...",
      allCountries: "Tutti i paesi",
      allYears: "Tutti gli anni",
      allStatus: "Tutti gli stati",
      statusCompleted: "Immagini completate",
      statusActive: "Camere attive",
      sortNewest: "Più recenti",
      sortLongest: "Esposizione più lunga",
      sortArcs: "Più archi solari",
      sortOldest: "Meno recenti",
      sortRandom: "Casuale",
      resetFilters: "Reimposta filtri",
      resultsOne: "1 voce",
      resultsMany: "{n} voci",
      daysShort: "giorni",
      arcsShort: "archi",
      cloudyShort: "nuvoloso",
      badgeCompleted: "Completata",
      badgeActive: "Attiva",
      noImage: "Nessuna immagine",
      loading: "Caricamento solargrafie...",
      emptyTitle: "Nessuna solargrafia trovata",
      emptyText: "Prova a modificare i filtri o la ricerca.",
      errorTitle: "Impossibile caricare i dati",
      errorText: "Riprova più tardi.",
      labelWindow: "Periodo",
      labelExposure: "Durata",
      labelArcs: "Archi solari",
      labelCamera: "Fotocamera",
      labelPaper: "Carta fotografica",
      labelSunHeight: "Altezza solare",
      labelOwner: "Fotografo / Team",
      labelCoords: "Coordinate",
      labelNote: "Nota curatoriale",
      imgMain: "Principale",
      imgDoku: "Setup",
      imgRaw: "Scansione grezza",
      fullscreen: "Schermo intero",
      mapShort: "Mappa",
      imprint: "Note legali",
      privacy: "Privacy",
    },
    uk: {
      pageTitle: "Галерея Солярографії",
      subtitle: "Аналогові довгі експозиції у світі",
      navMap: "Мапа",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      navSubmit: "Додати",
      ctaTitle: "Вашого фото ще немає?",
      ctaSub: "Надішліть солярографію або активну камеру на перевірку.",
      heroBadge: "Вибране · Найдовша експозиція",
      heroEyebrow: "Робота в центрі уваги",
      showOnMap: "Показати на мапі",
      openDetails: "Детальніше",
      kpiPhotos: "Знімків",
      kpiDays: "Днів експозиції",
      kpiRegions: "Регіонів",
      searchPlaceholder: "Пошук за назвою, камерою, папером, автором...",
      allCountries: "Усі країни",
      allYears: "Усі роки",
      allStatus: "Усі статуси",
      statusCompleted: "Готові знімки",
      statusActive: "Активні камери",
      sortNewest: "Спочатку нові",
      sortLongest: "Найдовша експозиція",
      sortArcs: "Найбільше дуг сонця",
      sortOldest: "Спочатку старі",
      sortRandom: "Випадково",
      resetFilters: "Скинути фільтри",
      resultsOne: "1 запис",
      resultsMany: "{n} записів",
      daysShort: "днів",
      arcsShort: "дуг",
      cloudyShort: "хмарно",
      badgeCompleted: "Завершено",
      badgeActive: "Триває",
      noImage: "Ще без фото",
      loading: "Завантаження солярографій...",
      emptyTitle: "Нічого не знайдено",
      emptyText: "Спробуйте змінити фільтри або запит.",
      errorTitle: "Не вдалося завантажити дані",
      errorText: "Будь ласка, спробуйте пізніше.",
      labelWindow: "Період",
      labelExposure: "Тривалість",
      labelArcs: "Сонячні дуги",
      labelCamera: "Камера",
      labelPaper: "Фотопапір",
      labelSunHeight: "Висота сонця",
      labelOwner: "Фотограф / Команда",
      labelCoords: "Координати",
      labelNote: "Нотатка куратора",
      imgMain: "Основне",
      imgDoku: "Установка",
      imgRaw: "Сирий скан",
      fullscreen: "На весь екран",
      mapShort: "Мапа",
      imprint: "Імпринт",
      privacy: "Конфіденційність",
    },
    ru: {
      pageTitle: "Галерея Солярографии",
      subtitle: "Аналоговые длинные выдержки по всему миру",
      navMap: "Карта",
      navGallery: "Галерея",
      navEditor: "Конвертер",
      navSubmit: "Добавить",
      ctaTitle: "Вашего фото здесь ещё нет?",
      ctaSub: "Отправьте солярографию или активную камеру на проверку.",
      heroBadge: "Выбор · Самая длинная выдержка",
      heroEyebrow: "Работа в центре внимания",
      showOnMap: "Показать на карте",
      openDetails: "Подробнее",
      kpiPhotos: "Снимков",
      kpiDays: "Дней выдержки",
      kpiRegions: "Регионов",
      searchPlaceholder: "Поиск по названию, камере, бумаге, автору...",
      allCountries: "Все страны",
      allYears: "Все годы",
      allStatus: "Все статусы",
      statusCompleted: "Готовые снимки",
      statusActive: "Активные камеры",
      sortNewest: "Сначала новые",
      sortLongest: "Самая длинная выдержка",
      sortArcs: "Больше дуг солнца",
      sortOldest: "Сначала старые",
      sortRandom: "Случайно",
      resetFilters: "Сбросить фильтры",
      resultsOne: "1 запись",
      resultsMany: "{n} записей",
      daysShort: "дн.",
      arcsShort: "дуг",
      cloudyShort: "облачно",
      badgeCompleted: "Завершено",
      badgeActive: "В процессе",
      noImage: "Фото пока нет",
      loading: "Загрузка солярографий...",
      emptyTitle: "Подходящих солярографий не найдено",
      emptyText: "Попробуйте изменить фильтры или запрос.",
      errorTitle: "Не удалось загрузить данные",
      errorText: "Попробуйте повторить позже.",
      labelWindow: "Период",
      labelExposure: "Длительность",
      labelArcs: "Солнечные дуги",
      labelCamera: "Камера",
      labelPaper: "Фотобумага",
      labelSunHeight: "Высота солнца",
      labelOwner: "Фотограф / Команда",
      labelCoords: "Координаты",
      labelNote: "Заметка куратора",
      imgMain: "Основное",
      imgDoku: "Установка",
      imgRaw: "Сырой скан",
      fullscreen: "На весь экран",
      mapShort: "Карта",
      imprint: "Выходные данные",
      privacy: "Конфиденциальность",
    },
    es: {
      pageTitle: "Galería Solargrafie",
      subtitle: "Largas exposiciones analógicas en el mundo",
      navMap: "Mapa",
      navGallery: "Galería",
      navEditor: "Conversor",
      navSubmit: "Enviar",
      ctaTitle: "¿Falta tu foto aquí?",
      ctaSub: "Envía tu solargrafía o cámara activa para revisión.",
      heroBadge: "Destacada · Mayor exposición",
      heroEyebrow: "Obra destacada",
      showOnMap: "Ver en el mapa",
      openDetails: "Ver detalles",
      kpiPhotos: "Imágenes",
      kpiDays: "Días de exposición",
      kpiRegions: "Regiones",
      searchPlaceholder: "Buscar título, cámara, papel, fotógrafo...",
      allCountries: "Todos los países",
      allYears: "Todos los años",
      allStatus: "Todos los estados",
      statusCompleted: "Fotos terminadas",
      statusActive: "Cámaras activas",
      sortNewest: "Más recientes",
      sortLongest: "Mayor exposición",
      sortArcs: "Más arcos solares",
      sortOldest: "Más antiguas",
      sortRandom: "Aleatorio",
      resetFilters: "Restablecer filtros",
      resultsOne: "1 entrada",
      resultsMany: "{n} entradas",
      daysShort: "días",
      arcsShort: "arcos",
      cloudyShort: "nublado",
      badgeCompleted: "Completada",
      badgeActive: "Activa",
      noImage: "Sin imagen aún",
      loading: "Cargando solargrafías...",
      emptyTitle: "No se encontraron solargrafías",
      emptyText: "Prueba a cambiar los filtros o la búsqueda.",
      errorTitle: "No se pudieron cargar los datos",
      errorText: "Inténtalo de nuevo más tarde.",
      labelWindow: "Periodo",
      labelExposure: "Exposición",
      labelArcs: "Arcos solares",
      labelCamera: "Cámara",
      labelPaper: "Papel fotográfico",
      labelSunHeight: "Altura solar",
      labelOwner: "Fotógrafo / Equipo",
      labelCoords: "Coordenadas",
      labelNote: "Nota curatorial",
      imgMain: "Principal",
      imgDoku: "Montaje",
      imgRaw: "Escaneo raw",
      fullscreen: "Pantalla completa",
      mapShort: "Mapa",
      imprint: "Aviso legal",
      privacy: "Privacidad",
    },
  };

  let currentLang = localStorage.getItem("app_lang") || cfg.defaultLanguage || "de";
  if (!UI_STRINGS[currentLang]) currentLang = "de";

  let allItems = [];
  let filteredItems = [];
  let countries = [];
  let randomOrder = new Map();
  let currentModalPos = -1;
  let currentSlideIdx = 0;
  let currentSlides = [];

  function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.de[key] || key;
  }

  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function safeHttpUrl(raw) {
    try {
      const u = new URL(raw, window.location.href);
      return u.protocol === "https:" || u.protocol === "http:" ? u.href : null;
    } catch {
      return null;
    }
  }

  function resolveImageUrl(val) {
    if (!val) return "";
    const s = String(val).trim();
    if (!s) return "";
    if (s.startsWith("https://") || s.startsWith("http://")) return s;
    const localBase = cfg.localImageFolder || "./Bilder/";
    return localBase + s;
  }

  function parseDateStr(str) {
    if (!str) return null;
    const s = String(str).trim();
    if (/^\d{4}-\d{2}-\d{2}/.test(s)) {
      const d = new Date(s);
      return isNaN(d.getTime()) ? null : d;
    }
    const ch = s.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})$/);
    if (ch) {
      const d = new Date(Number(ch[3]), Number(ch[2]) - 1, Number(ch[1]));
      return isNaN(d.getTime()) ? null : d;
    }
    const d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  }

  function formatDateDisplay(str) {
    const d = parseDateStr(str);
    if (!d) return str ? String(str) : "–";
    return d.toLocaleDateString(currentLang === "de" ? "de-CH" : currentLang);
  }

  function computeDays(row) {
    const num = Number(row.tage_belichtung);
    if (Number.isFinite(num) && num > 0) return Math.round(num);
    const p = parseDateStr(row.placed);
    const o = parseDateStr(row.opened);
    if (p && o) {
      const diff = Math.abs(o.getTime() - p.getTime());
      return Math.max(1, Math.ceil(diff / (1000 * 60 * 60 * 24)));
    }
    return 0;
  }

  function getYear(row) {
    const d = parseDateStr(row.opened) || parseDateStr(row.placed) || parseDateStr(row.zeitstempel);
    return d ? d.getFullYear() : null;
  }

  function getSortDate(row) {
    const d = parseDateStr(row.opened) || parseDateStr(row.placed) || parseDateStr(row.zeitstempel);
    return d ? d.getTime() : 0;
  }

  function fmtCount(n, oneKey, manyKey) {
    const dict = UI_STRINGS[currentLang] || UI_STRINGS.de;
    const unit = Number(n) === 1 && dict[oneKey] ? dict[oneKey] : t(manyKey);
    return `${n} ${unit}`;
  }

  function getThumbnailImage(row) {
    return resolveImageUrl(row.bild_thumbnail || "");
  }

  function getPrimaryImage(row) {
    return resolveImageUrl(
      row.bild_haupt || row.bild_url || row.bild_doku || row.bild_thumbnail || "",
    );
  }

  function getOwnerPlain(owner) {
    if (!owner) return "";
    if (typeof owner === "string" && owner.startsWith("[")) {
      try {
        const arr = JSON.parse(owner);
        if (Array.isArray(arr)) return arr.map((v) => String(v).trim()).join(" · ");
      } catch {
        // Fallback below
      }
    }
    return String(owner);
  }

  function formatOwnerHtml(owner) {
    if (!owner) return "–";
    let html = escapeHtml(owner);
    try {
      if (typeof owner === "string" && owner.startsWith("[")) {
        const arr = JSON.parse(owner);
        if (Array.isArray(arr)) {
          html = arr
            .map((raw) => {
              const val = String(raw).trim();
              const label = escapeHtml(val);
              if (val.startsWith("@")) {
                const handle = encodeURIComponent(val.substring(1));
                return `<a href="https://instagram.com/${handle}" target="_blank" rel="noopener noreferrer">${label}</a>`;
              }
              if (val.includes("@") && !/[\s<>"']/.test(val)) {
                return `<a href="mailto:${escapeHtml(val)}">${label}</a>`;
              }
              if (val.startsWith("www.") || val.startsWith("http")) {
                const url = safeHttpUrl(val.startsWith("http") ? val : "https://" + val);
                return url
                  ? `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`
                  : label;
              }
              return label;
            })
            .join(" &bull; ");
        }
      }
    } catch {
      // keep escaped string
    }
    return html;
  }

  // Nächstgelegenes Land aus der countries-Tabelle zuordnen (solange kein country_code in solargrafien existiert)
  function assignCountryCode(row) {
    const lat = Number(row.lat);
    const lng = Number(row.lng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng) || countries.length === 0) {
      return null;
    }
    let best = null;
    let bestDist = Infinity;
    for (const c of countries) {
      const cLat = Number(c.lat);
      const cLng = Number(c.lng);
      if (!Number.isFinite(cLat) || !Number.isFinite(cLng)) continue;
      // Grobe gewichtete Distanz (mit Kosinus für Längengrade)
      const dLat = lat - cLat;
      const dLng = (lng - cLng) * Math.cos(((lat + cLat) * Math.PI) / 360);
      const d = dLat * dLat + dLng * dLng;
      if (d < bestDist) {
        bestDist = d;
        best = c.country_code;
      }
    }
    return best ? String(best).toLowerCase() : null;
  }

  function getCountryMeta(code) {
    if (!code) return null;
    return countries.find((c) => String(c.country_code).toLowerCase() === code) || null;
  }

  function getCountryName(c) {
    if (!c) return "";
    return c[`name_${currentLang}`] || c.name_de || c.name_en || c.country_code;
  }

  function getFlagPrefix(c) {
    if (!c || !c.flag) return "";
    if (String(c.flag).startsWith("https://")) return "";
    return `${c.flag} `;
  }

  function buildSlides(row) {
    const list = [];
    const main = resolveImageUrl(row.bild_haupt || row.bild_url);
    const doku = resolveImageUrl(row.bild_doku);
    const raw = resolveImageUrl(row.bild_raw);
    if (main) list.push({ url: main, label: t("imgMain") });
    if (doku && doku !== main) list.push({ url: doku, label: t("imgDoku") });
    if (raw && raw !== main && raw !== doku) list.push({ url: raw, label: t("imgRaw") });
    if (list.length === 0) {
      const thumb = resolveImageUrl(row.bild_thumbnail);
      if (thumb) list.push({ url: thumb, label: t("imgMain") });
    }
    return list;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = `${t("pageTitle")} | Solargrafie`;
    const map = {
      "gal-header-title": "pageTitle",
      "gal-header-subtitle": "subtitle",
      "nav-map-text": "navMap",
      "nav-gallery-text": "navGallery",
      "nav-editor-text": "navEditor",
      "nav-submit-text": "navSubmit",
      "hero-badge-text": "heroBadge",
      "hero-eyebrow": "heroEyebrow",
      "kpi-photos-lbl": "kpiPhotos",
      "kpi-days-lbl": "kpiDays",
      "kpi-regions-lbl": "kpiRegions",
      "btn-reset-filters": "resetFilters",
      "footer-imprint-link": "imprint",
      "footer-privacy-link": "privacy",
    };
    for (const [id, key] of Object.entries(map)) {
      const el = document.getElementById(id);
      if (el) el.textContent = t(key);
    }
    const search = document.getElementById("filter-search");
    if (search) search.placeholder = t("searchPlaceholder");

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === currentLang);
    });

    populateFilterDropdowns();
    renderHero();
    applyFiltersAndRender();
    if (currentModalPos >= 0 && document.getElementById("gal-modal-backdrop").classList.contains("active")) {
      renderModalContent();
    }
  }

  function populateFilterDropdowns() {
    const countrySel = document.getElementById("filter-country");
    const prevCountry = countrySel.value;
    const usedCodes = new Set(allItems.map((i) => i._countryCode).filter(Boolean));
    countrySel.innerHTML = "";
    const optAllC = document.createElement("option");
    optAllC.value = "";
    optAllC.textContent = t("allCountries");
    countrySel.appendChild(optAllC);
    countries
      .filter((c) => usedCodes.has(String(c.country_code).toLowerCase()))
      .forEach((c) => {
        const opt = document.createElement("option");
        opt.value = String(c.country_code).toLowerCase();
        opt.textContent = `${getFlagPrefix(c)}${getCountryName(c)}`;
        countrySel.appendChild(opt);
      });
    countrySel.value = prevCountry;

    const yearSel = document.getElementById("filter-year");
    const prevYear = yearSel.value;
    const years = Array.from(new Set(allItems.map((i) => i._year).filter(Boolean))).sort((a, b) => b - a);
    yearSel.innerHTML = "";
    const optAllY = document.createElement("option");
    optAllY.value = "";
    optAllY.textContent = t("allYears");
    yearSel.appendChild(optAllY);
    years.forEach((y) => {
      const opt = document.createElement("option");
      opt.value = String(y);
      opt.textContent = String(y);
      yearSel.appendChild(opt);
    });
    yearSel.value = prevYear;

    const statusSel = document.getElementById("filter-status");
    const prevStatus = statusSel.value;
    statusSel.innerHTML = "";
    [
      ["", t("allStatus")],
      ["completed", t("statusCompleted")],
      ["active", t("statusActive")],
    ].forEach(([val, lbl]) => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = lbl;
      statusSel.appendChild(opt);
    });
    statusSel.value = prevStatus;

    const sortSel = document.getElementById("filter-sort");
    const prevSort = sortSel.value || "newest";
    sortSel.innerHTML = "";
    [
      ["newest", t("sortNewest")],
      ["longest", t("sortLongest")],
      ["arcs", t("sortArcs")],
      ["oldest", t("sortOldest")],
      ["random", t("sortRandom")],
    ].forEach(([val, lbl]) => {
      const opt = document.createElement("option");
      opt.value = val;
      opt.textContent = lbl;
      sortSel.appendChild(opt);
    });
    sortSel.value = prevSort;
  }

  function renderHero() {
    const heroEl = document.getElementById("gallery-hero");
    const withImg = allItems.filter((item) => item._img);
    if (withImg.length === 0) {
      heroEl.classList.add("hidden");
      return;
    }

    // Highlight: fertiges Bild mit längster Belichtungsdauer
    const completedWithImg = withImg.filter((i) => i._completed);
    const pool = completedWithImg.length > 0 ? completedWithImg : withImg;
    const featured = pool.slice().sort((a, b) => b._days - a._days)[0];

    const totalDays = allItems.reduce((sum, i) => sum + i._days, 0);
    const regionCount = new Set(allItems.map((i) => i._countryCode).filter(Boolean)).size || 1;

    document.getElementById("hero-img").src = featured._img;
    document.getElementById("hero-img").alt = featured.titel || "Solargrafie Highlight";
    document.getElementById("hero-title").textContent = featured.titel || "Ohne Titel";

    const meta = document.getElementById("hero-meta");
    meta.innerHTML = "";
    const cMeta = getCountryMeta(featured._countryCode);
    const chips = [];
    if (cMeta) chips.push(`${getFlagPrefix(cMeta)}${getCountryName(cMeta)}`);
    if (featured._days > 0) chips.push(`☀ ${fmtCount(featured._days, "dayOne", "daysShort")}`);
    if (featured.sichtbare_boegen) chips.push(`⌒ ${fmtCount(featured.sichtbare_boegen, "arcOne", "arcsShort")}`);
    if (featured._year) chips.push(String(featured._year));
    chips.forEach((txt) => {
      const span = document.createElement("span");
      span.className = "hero-chip";
      span.textContent = txt;
      meta.appendChild(span);
    });

    const noteEl = document.getElementById("hero-note");
    const noteText = featured.status || "";
    noteEl.textContent = noteText ? `„${noteText}“` : "";
    noteEl.classList.toggle("hidden", !noteText);

    const openBtn = document.getElementById("hero-open-btn");
    openBtn.textContent = t("openDetails");
    openBtn.onclick = () => openItemDirect(featured);

    const mapBtn = document.getElementById("hero-map-btn");
    mapBtn.textContent = t("showOnMap");
    mapBtn.href = `index.html?id=${encodeURIComponent(featured.id)}`;

    document.getElementById("hero-media").onclick = () => openItemDirect(featured);

    document.getElementById("kpi-photos-val").textContent = String(allItems.length);
    document.getElementById("kpi-days-val").textContent = totalDays.toLocaleString("de-CH");
    document.getElementById("kpi-regions-val").textContent = String(regionCount);

    heroEl.classList.remove("hidden");
  }

  function applyFiltersAndRender() {
    const query = (document.getElementById("filter-search").value || "").trim().toLowerCase();
    const country = document.getElementById("filter-country").value;
    const year = document.getElementById("filter-year").value;
    const status = document.getElementById("filter-status").value;
    const sort = document.getElementById("filter-sort").value || "newest";

    filteredItems = allItems.filter((item) => {
      if (country && item._countryCode !== country) return false;
      if (year && String(item._year) !== year) return false;
      if (status === "completed" && !item._completed) return false;
      if (status === "active" && item._completed) return false;
      if (query) {
        const hay = [
          item.titel,
          item.kamera,
          item.fotopapier,
          getOwnerPlain(item.owner),
          item.status,
          getCountryName(getCountryMeta(item._countryCode)),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (sort === "longest") {
      filteredItems.sort((a, b) => b._days - a._days);
    } else if (sort === "arcs") {
      filteredItems.sort((a, b) => (Number(b.sichtbare_boegen) || 0) - (Number(a.sichtbare_boegen) || 0));
    } else if (sort === "oldest") {
      filteredItems.sort((a, b) => a._sortDate - b._sortDate);
    } else if (sort === "random") {
      filteredItems.sort((a, b) => (randomOrder.get(a.id) || 0) - (randomOrder.get(b.id) || 0));
    } else {
      filteredItems.sort((a, b) => b._sortDate - a._sortDate);
    }

    const countEl = document.getElementById("results-count");
    countEl.textContent =
      filteredItems.length === 1
        ? t("resultsOne")
        : t("resultsMany").replace("{n}", String(filteredItems.length));

    const hasFilters = Boolean(query || country || year || status);
    document.getElementById("btn-reset-filters").classList.toggle("hidden", !hasFilters);

    renderGrid();
  }

  function renderGrid() {
    const grid = document.getElementById("gallery-grid");
    const state = document.getElementById("gallery-state");
    grid.innerHTML = "";

    if (filteredItems.length === 0) {
      grid.classList.add("hidden");
      state.classList.remove("hidden");
      state.innerHTML = `<h3>${escapeHtml(t("emptyTitle"))}</h3><p>${escapeHtml(t("emptyText"))}</p>`;
      return;
    }

    state.classList.add("hidden");
    grid.classList.remove("hidden");

    const frag = document.createDocumentFragment();
    filteredItems.forEach((item, pos) => {
      const card = document.createElement("article");
      card.className = "gallery-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", item.titel || "Solargrafie");

      const mediaHtml = item._img
        ? `<img src="${escapeHtml(item._img)}" alt="${escapeHtml(item.titel || "Solargrafie")}" loading="eager" decoding="sync" />`
        : `<div class="card-placeholder"><span>☀</span><span>${escapeHtml(t("noImage"))}</span></div>`;

      const statusBadgeClass = item._completed ? "card-badge" : "card-badge card-badge-active";
      const statusText = item._completed ? t("badgeCompleted") : t("badgeActive");
      const daysBadge =
        item._days > 0
          ? `<span class="card-badge card-badge-days">${escapeHtml(fmtCount(item._days, "dayOne", "daysShort"))}</span>`
          : "";

      const cMeta = getCountryMeta(item._countryCode);
      const detailParts = [];
      if (cMeta) {
        detailParts.push(`<span class="card-detail-item">${escapeHtml(getFlagPrefix(cMeta) + getCountryName(cMeta))}</span>`);
      }
      if (item.sichtbare_boegen) {
        detailParts.push(`<span class="card-detail-item">⌒ ${escapeHtml(fmtCount(item.sichtbare_boegen, "arcOne", "arcsShort"))}</span>`);
      }
      if (item.kamera) {
        detailParts.push(`<span class="card-detail-item">${escapeHtml(item.kamera)}</span>`);
      }

      const ownerText = getOwnerPlain(item.owner);
      const mapUrl = `index.html?id=${encodeURIComponent(item.id)}`;

      card.innerHTML = `
        <div class="card-media">
          ${mediaHtml}
          <div class="card-badges">
            <span class="${statusBadgeClass}">${escapeHtml(statusText)}</span>
            ${daysBadge}
          </div>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h2 class="card-title">${escapeHtml(item.titel || "Ohne Titel")}</h2>
            <span class="card-year">${escapeHtml(item._year || "")}</span>
          </div>
          <div class="card-details">${detailParts.join("")}</div>
          <div class="card-footer">
            <span>${escapeHtml(ownerText || "–")}</span>
            <a href="${mapUrl}" class="card-map-link" data-stop-card="1">⌖ ${escapeHtml(t("mapShort"))}</a>
          </div>
        </div>
      `;

      const imgEl = card.querySelector(".card-media img");
      if (imgEl) {
        imgEl.addEventListener("error", function handleImgError() {
          if (item._thumb && imgEl.src !== item._thumb) {
            imgEl.src = item._thumb;
          } else {
            imgEl.removeEventListener("error", handleImgError);
            const placeholder = document.createElement("div");
            placeholder.className = "card-placeholder";
            placeholder.innerHTML = `<span>☀</span><span>${escapeHtml(t("noImage"))}</span>`;
            imgEl.replaceWith(placeholder);
          }
        });
      }

      card.addEventListener("click", (e) => {
        if (e.target.closest("[data-stop-card]")) return;
        openModalAt(pos);
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModalAt(pos);
        }
      });

      frag.appendChild(card);
    });

    // Einladende Abschluss-Kachel "Solargrafie einreichen"
    const cta = document.createElement("a");
    cta.href = "einreichen.html";
    cta.className = "gallery-cta-card";
    cta.innerHTML = `
      <span class="gallery-cta-plus" aria-hidden="true">+</span>
      <span class="gallery-cta-title">${escapeHtml(t("ctaTitle"))}</span>
      <span class="gallery-cta-sub">${escapeHtml(t("ctaSub"))}</span>
    `;
    frag.appendChild(cta);

    grid.appendChild(frag);
  }

  function openItemDirect(item) {
    const pos = filteredItems.findIndex((x) => x.id === item.id);
    if (pos >= 0) {
      openModalAt(pos);
      return;
    }
    // Falls durch Filter ausgeblendet: temporär direkt öffnen
    currentModalPos = -1;
    renderModalForItem(item);
    document.getElementById("gal-modal-backdrop").classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function openModalAt(pos) {
    if (pos < 0 || pos >= filteredItems.length) return;
    currentModalPos = pos;
    renderModalContent();
    document.getElementById("gal-modal-backdrop").classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function renderModalContent() {
    const item = filteredItems[currentModalPos];
    if (!item) return;
    renderModalForItem(item);
  }

  function renderModalForItem(item) {
    currentSlides = buildSlides(item);
    currentSlideIdx = 0;
    updateModalSlide();

    document.getElementById("gal-modal-title").textContent = item.titel || "Ohne Titel";
    const cMeta = getCountryMeta(item._countryCode);
    const subParts = [];
    if (cMeta) subParts.push(`${getFlagPrefix(cMeta)}${getCountryName(cMeta)}`);
    subParts.push(item._completed ? t("badgeCompleted") : t("badgeActive"));
    document.getElementById("gal-modal-sub").textContent = subParts.join(" · ");

    const specs = document.getElementById("gal-modal-specs");
    const rows = [
      [t("labelWindow"), `${formatDateDisplay(item.placed)} → ${formatDateDisplay(item.opened)}`],
      [t("labelExposure"), item._days > 0 ? `${item._days} ${t("daysShort")}` : "–"],
      [
        t("labelArcs"),
        item.sichtbare_boegen
          ? `${item.sichtbare_boegen} ${t("arcsShort")}${item.tage_verdeckt ? ` (${item.tage_verdeckt} ${t("cloudyShort")})` : ""}`
          : "–",
      ],
      [
        t("labelSunHeight"),
        item.sonnenhoehe_max || item.sonnenhoehe_min
          ? `${item.sonnenhoehe_max ?? "–"}° / ${item.sonnenhoehe_min ?? "–"}°`
          : "–",
      ],
      [t("labelCamera"), item.kamera || "–"],
      [t("labelPaper"), item.fotopapier || "–"],
      [t("labelCoords"), Number.isFinite(Number(item.lat)) && Number.isFinite(Number(item.lng)) ? `${Number(item.lat).toFixed(4)}, ${Number(item.lng).toFixed(4)}` : "–"],
    ];

    specs.innerHTML = rows
      .map(
        ([label, val]) => `
        <div class="gal-spec">
          <div class="gal-spec-label">${escapeHtml(label)}</div>
          <div class="gal-spec-val">${escapeHtml(val)}</div>
        </div>
      `,
      )
      .join("");

    const ownerDiv = document.createElement("div");
    ownerDiv.className = "gal-spec";
    ownerDiv.innerHTML = `
      <div class="gal-spec-label">${escapeHtml(t("labelOwner"))}</div>
      <div class="gal-spec-val gal-owner-links">${formatOwnerHtml(item.owner)}</div>
    `;
    specs.appendChild(ownerDiv);

    const noteEl = document.getElementById("gal-modal-note");
    if (item.status) {
      noteEl.textContent = `„${item.status}“`;
      noteEl.classList.remove("hidden");
    } else {
      noteEl.classList.add("hidden");
    }

    const mapLink = document.getElementById("gal-modal-map-link");
    mapLink.textContent = `⌖ ${t("showOnMap")}`;
    mapLink.href = `index.html?id=${encodeURIComponent(item.id)}`;

    const fsBtn = document.getElementById("gal-modal-fs-btn");
    fsBtn.textContent = t("fullscreen");
    fsBtn.classList.toggle("hidden", currentSlides.length === 0);
  }

  function updateModalSlide() {
    const img = document.getElementById("gal-modal-img");
    const prevBtn = document.getElementById("gal-carousel-prev");
    const nextBtn = document.getElementById("gal-carousel-next");
    const dots = document.getElementById("gal-carousel-dots");

    if (currentSlides.length === 0) {
      img.src = "";
      img.alt = t("noImage");
      img.style.display = "none";
      prevBtn.classList.add("hidden");
      nextBtn.classList.add("hidden");
      dots.classList.add("hidden");
      return;
    }

    img.style.display = "block";
    img.src = currentSlides[currentSlideIdx].url;
    img.alt = currentSlides[currentSlideIdx].label;

    const multi = currentSlides.length > 1;
    prevBtn.classList.toggle("hidden", !multi);
    nextBtn.classList.toggle("hidden", !multi);
    dots.classList.toggle("hidden", !multi);
    dots.innerHTML = "";

    if (multi) {
      currentSlides.forEach((slide, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "gal-carousel-dot" + (i === currentSlideIdx ? " active" : "");
        b.textContent = slide.label;
        b.onclick = () => {
          currentSlideIdx = i;
          updateModalSlide();
        };
        dots.appendChild(b);
      });
    }
  }

  function closeModal() {
    document.getElementById("gal-modal-backdrop").classList.remove("active");
    document.body.style.overflow = "";
    currentModalPos = -1;
  }

  function openFullscreen() {
    if (currentSlides.length === 0) return;
    document.getElementById("gal-fullscreen-img").src = currentSlides[currentSlideIdx].url;
    document.getElementById("gal-fullscreen").classList.add("active");
  }

  function closeFullscreen() {
    document.getElementById("gal-fullscreen").classList.remove("active");
  }

  async function loadData() {
    const state = document.getElementById("gallery-state");
    state.classList.remove("hidden");
    state.innerHTML = `<p>${escapeHtml(t("loading"))}</p>`;

    if (!supabaseClient) {
      state.innerHTML = `<h3>${escapeHtml(t("errorTitle"))}</h3><p>${escapeHtml(t("errorText"))}</p>`;
      return;
    }

    try {
      const [sgRes, countryRes] = await Promise.all([
        supabaseClient.from("solargrafien").select(PUBLIC_SOLARGRAFIE_COLUMNS),
        supabaseClient.from("countries").select("*").order("sort_order", { ascending: true }),
      ]);

      if (sgRes.error) throw sgRes.error;
      countries = Array.isArray(countryRes.data) ? countryRes.data : [];

      allItems = (sgRes.data || []).map((row) => {
        randomOrder.set(row.id, Math.random());
        return {
          ...row,
          _img: getPrimaryImage(row),
          _thumb: getThumbnailImage(row),
          _days: computeDays(row),
          _year: getYear(row),
          _sortDate: getSortDate(row),
          _completed: Boolean(row.opened && String(row.opened).trim() !== ""),
          _countryCode: assignCountryCode(row),
        };
      });

      populateFilterDropdowns();
      renderHero();
      applyFiltersAndRender();
    } catch (err) {
      console.error("Galerie-Ladefehler:", err);
      state.classList.remove("hidden");
      state.innerHTML = `<h3>${escapeHtml(t("errorTitle"))}</h3><p>${escapeHtml(t("errorText"))}</p>`;
    }
  }

  function bindEvents() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.dataset.lang;
        if (!UI_STRINGS[lang]) return;
        currentLang = lang;
        localStorage.setItem("app_lang", lang);
        applyStaticTranslations();
      });
    });

    ["filter-search", "filter-country", "filter-year", "filter-status"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener(id === "filter-search" ? "input" : "change", applyFiltersAndRender);
    });

    document.getElementById("filter-sort").addEventListener("change", (e) => {
      if (e.target.value === "random") {
        allItems.forEach((item) => randomOrder.set(item.id, Math.random()));
      }
      applyFiltersAndRender();
    });

    document.getElementById("btn-reset-filters").addEventListener("click", () => {
      document.getElementById("filter-search").value = "";
      document.getElementById("filter-country").value = "";
      document.getElementById("filter-year").value = "";
      document.getElementById("filter-status").value = "";
      document.getElementById("filter-sort").value = "newest";
      applyFiltersAndRender();
    });

    document.getElementById("gal-modal-close").addEventListener("click", closeModal);
    document.getElementById("gal-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "gal-modal-backdrop") closeModal();
    });

    document.getElementById("gal-carousel-prev").addEventListener("click", () => {
      if (currentSlides.length < 2) return;
      currentSlideIdx = (currentSlideIdx - 1 + currentSlides.length) % currentSlides.length;
      updateModalSlide();
    });
    document.getElementById("gal-carousel-next").addEventListener("click", () => {
      if (currentSlides.length < 2) return;
      currentSlideIdx = (currentSlideIdx + 1) % currentSlides.length;
      updateModalSlide();
    });

    document.getElementById("gal-modal-nav-prev").addEventListener("click", () => {
      if (currentModalPos < 0 || filteredItems.length < 2) return;
      currentModalPos = (currentModalPos - 1 + filteredItems.length) % filteredItems.length;
      renderModalContent();
    });
    document.getElementById("gal-modal-nav-next").addEventListener("click", () => {
      if (currentModalPos < 0 || filteredItems.length < 2) return;
      currentModalPos = (currentModalPos + 1) % filteredItems.length;
      renderModalContent();
    });

    document.getElementById("gal-modal-img").addEventListener("click", openFullscreen);
    document.getElementById("gal-modal-fs-btn").addEventListener("click", openFullscreen);
    document.getElementById("gal-fullscreen-close").addEventListener("click", closeFullscreen);
    document.getElementById("gal-fullscreen").addEventListener("click", (e) => {
      if (e.target.id === "gal-fullscreen") closeFullscreen();
    });

    document.addEventListener("keydown", (e) => {
      const fsActive = document.getElementById("gal-fullscreen").classList.contains("active");
      const modalActive = document.getElementById("gal-modal-backdrop").classList.contains("active");

      if (e.key === "Escape") {
        if (fsActive) closeFullscreen();
        else if (modalActive) closeModal();
      } else if (modalActive && !fsActive && currentModalPos >= 0 && filteredItems.length > 1) {
        if (e.key === "ArrowLeft") {
          currentModalPos = (currentModalPos - 1 + filteredItems.length) % filteredItems.length;
          renderModalContent();
        } else if (e.key === "ArrowRight") {
          currentModalPos = (currentModalPos + 1) % filteredItems.length;
          renderModalContent();
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    applyStaticTranslations();
    loadData();
  });
})();
