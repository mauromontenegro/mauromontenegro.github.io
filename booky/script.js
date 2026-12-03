(function () {
  const I18N = {
    es: {
      pageTitle: "Booky — Tu compañero de lectura",
      "nav.features": "Funciones",
      "nav.sync": "Offline y nube",
      "nav.download": "Descargar",
      "hero.eyebrow": "Tu compañero de lectura",
      "hero.title": "Tu biblioteca, <em>cada página</em> a tu ritmo.",
      "hero.subtitle":
        "Registrá y seguí el progreso de tus libros físicos, digitales y audiolibros sin depender de internet. Cuando estés conectado, buscá títulos y sincronizá tu progreso con Google Drive.",
      "hero.ctaPrimary": "Descargar APK",
      "hero.ctaSecondary": "Cómo instalar",
      "theme.classic": "Clásico",
      "theme.forest": "Bosque",
      "theme.midnight": "Medianoche",

      "app.syncOk": "Sincronizado",
      "app.fmtPhysical": "Físico",
      "app.fmtDigital": "Digital",
      "app.fmtAudio": "Audio",

      "app.home.greeting": "Hola, Mauro",
      "app.home.featuredProg": "Página 340 de 1248 · Cap. 24 de 89",
      "app.home.featuredLast": "Tu última lectura fue ayer",
      "app.home.continueBtn": "Seguir leyendo",
      "app.home.inProgress": "En curso",
      "app.home.myBooks": "Mis libros",
      "app.home.paused": "Pausados",
      "app.home.collections": "Colecciones",
      "app.home.itineraries": "Itinerarios de lectura",
      "app.home.wishlist": "En tu lista de deseos",

      "app.search.screenTitle": "Buscar",
      "app.search.placeholder": "Buscar por título o ISBN",
      "app.search.libraryTitle": "En tu biblioteca (24)",
      "app.search.collectionsTitle": "Colecciones (6)",
      "app.search.books3": "3 libros",
      "app.search.books5": "5 libros",
      "app.search.gFantasy": "Fantasía",
      "app.search.gScifi": "Ciencia Ficción",
      "app.search.gFiction": "Ficción",
      "app.search.gNovel": "Novela",

      "app.stats.screenTitle": "Estadísticas",
      "app.stats.generalTitle": "Actividad general",
      "app.stats.pagesToday": "Páginas leídas hoy",
      "app.stats.kStreak": "Racha actual",
      "app.stats.streakVal": "12 días",
      "app.stats.kBest": "Mejor racha",
      "app.stats.bestVal": "21 días",
      "app.stats.achTitle": "Logros",
      "app.stats.achSub": "18 de 22 logros obtenidos",
      "app.stats.achNew": "4 nuevos",
      "app.stats.viewAch": "Ver logros",
      "app.stats.forecastNote": "🔥 Al ritmo actual, podrías terminar este libro en 49 días",
      "app.stats.periodTitle": "Resumen del período",
      "app.stats.r7d": "Últimos 7 días",
      "app.stats.r30d": "Últimos 30 días",
      "app.stats.rMonth": "Por mes",
      "app.stats.pagesPeriod": "Páginas leídas",
      "app.stats.added": "Libros añadidos",
      "app.stats.finished": "Libros terminados",
      "app.stats.ritualTitle": "Ritual vespertino",
      "app.stats.ritualDesc": "De acuerdo a tus sesiones registradas en este período, la tarde es tu momento preferido para leer.",
      "app.stats.sessionsTitle": "Sesiones de lectura",
      "app.stats.sTotal": "Sesiones totales",
      "app.stats.sPages": "Páginas por sesión",
      "app.stats.sTime": "* Tiempo de lectura",
      "app.stats.sAvg": "* Promedio por sesión",
      "app.stats.sFootnote": "* Solo consideran sesiones de lectura con tiempo registrado.",
      "app.stats.heatmapTitle": "Actividad diaria",
      "app.stats.heatmapSummary": "837 páginas leídas en el período seleccionado (promedio: 28 págs/día)",

      "app.settings.screenTitle": "Configuración",
      "app.settings.profileTitle": "Perfil",
      "app.settings.appearanceLbl": "APARIENCIA",
      "app.settings.langLbl": "IDIOMA",
      "app.settings.langVal": "Español",
      "app.settings.helpTitle": "Ayuda y recorrido",
      "app.settings.helpDesc": "Repasa las funciones principales de Booky cuando lo necesites.",
      "app.settings.tourBtn": "Ver recorrido",
      "app.settings.accountTitle": "Cuenta y sincronización",
      "app.settings.syncOk": "Sincronización correcta",
      "app.settings.syncTime": "Última sincronización: 03 dic, 9:25",
      "app.settings.syncNow": "Sincronizar ahora",
      "app.settings.filesTitle": "Archivos",
      "app.settings.filesDesc": "Locales o subidos en la nube.",
      "app.settings.filesTotal": "6 archivos (2.4 MB en total)",
      "app.settings.filesCloud": "6 en la nube",
      "app.settings.filesLocal": "0 solo locales",
      "app.settings.manageFiles": "Gestionar almacenamiento",
      "app.settings.backupTitle": "Datos y respaldo",
      "app.settings.backupDesc": "Exporta tu biblioteca para migrarla a otro dispositivo o importa un respaldo anterior.",
      "app.settings.exportBtn": "Exportar datos",
      "app.settings.importBtn": "Importar datos",
      "app.settings.versionTitle": "Versión",
      "app.settings.changesBtn": "Ver cambios",

      "preview.tabHome": "Inicio",
      "preview.tabSearch": "Buscar",
      "preview.tabStats": "Estadísticas",
      "preview.tabSettings": "Configuración",
      "preview.caption": "Vista previa interactiva: navegá por las pestañas del teléfono y probá los 6 temas.",

      "features.kicker": "Pensada para lectores",
      "features.title": "Todo lo que acompaña tu lectura",
      "features.subtitle":
        "Desde un libro en papel hasta un audiolibro: registrá cada avance de la forma que te resulte más natural.",
      "features.f1Title": "Físico, digital, audiolibros y antologías",
      "features.f1Desc":
        "Llevá tu avance por páginas, porcentaje, capítulos o minutos de audio. Si leés libros de cuentos, podés marcar relato por relato.",
      "features.f2Title": "Ciclos y relecturas",
      "features.f2Desc":
        "Pausá un libro cuando lo necesites o volvé a leer tus favoritos. Cada vuelta guarda su propio historial de sesiones y notas sin borrar los anteriores.",
      "features.f3Title": "Colecciones e itinerarios",
      "features.f3Desc":
        "Agrupá libros por tema en colecciones o armá itinerarios paso a paso para tus próximas metas, siguiendo tu progreso hasta completarlos todos.",
      "features.f4Title": "Modo lectura con temporizador",
      "features.f4Desc":
        "Iniciá un cronómetro libre o fijá un temporizador para cada sesión. Aprovechá tus ratos disponibles y convertí la lectura en un hábito diario.",
      "features.f5Title": "Rachas diarias y logros",
      "features.f5Desc":
        "Sostené tu racha leyendo cada día y desbloqueá logros por distintas acciones en tu biblioteca, con medallas que suben de nivel a medida que avanzás.",
      "features.f6Title": "Resúmenes para compartir",
      "features.f6Desc":
        "Generá imágenes con tus estadísticas generales o celebrá al finalizar un libro, audiolibro, colección o itinerario con sus métricas particulares.",

      "bento.fPhysTitle": "Físico",
      "bento.fPhysDesc": "Páginas leídas",
      "bento.fDigTitle": "Digital",
      "bento.fDigDesc": "Porcentaje o capítulos",
      "bento.fAudTitle": "Audiolibro",
      "bento.fAudDesc": "Horas y minutos",
      "bento.fAnthTitle": "Antologías",
      "bento.fAnthDesc": "Relato por relato",
      "bento.streakTitle": "Racha diaria",
      "bento.streakSub": "Seguí tu constancia día a día",
      "bento.achTitle": "Logros por niveles",
      "bento.achSub": "Desbloqueables en cada meta",
      "bento.share1": "Estadísticas generales",
      "bento.share1Sub": "Páginas, horas y rachas",
      "bento.share2": "Libros y audiolibros",
      "bento.share2Sub": "Resumen al finalizar",
      "bento.share3": "Colecciones",
      "bento.share3Sub": "Métricas del grupo",
      "bento.share4": "Itinerarios",
      "bento.share4Sub": "Balance de la ruta",

      "sync.kicker": "Sin conexión y en la nube",
      "sync.title": "Tus libros siempre disponibles, con o sin internet",
      "sync.subtitle":
        "Tu biblioteca se guarda en tu teléfono para leer sin conexión. Con internet podés buscar y autocompletar libros al instante; y si asociás tu cuenta de Google, activás el respaldo en la nube y la sincronización entre dispositivos.",
      "sync.p1Title": "Usala sin conexión",
      "sync.p1Desc":
        "Cargá libros a mano, registrá sesiones, consultá tus estadísticas y exportá una copia de seguridad directa en tu dispositivo.",
      "sync.p2Title": "Búsqueda y autocompletado online",
      "sync.p2Desc":
        "Con internet podés buscar por título o autor, o escanear el código de barras del libro para completar portada y sinopsis al instante.",
      "sync.p3Title": "Cuenta de Google y sincronización",
      "sync.p3Desc":
        "Asociá tu cuenta de Google para respaldar tus datos y portadas en Google Drive y mantener tu biblioteca sincronizada entre dispositivos.",
      "pers.kicker": "A tu medida",
      "pers.title": "Personalizá tu espacio de lectura",
      "pers.desc":
        "Elegí un avatar ilustrado para tu perfil, cambiá entre 6 paletas de color según tu momento del día y usá Booky en español o inglés.",
      "sync.cardTitle": "Tu perfil lector",
      "sync.cardSub": "Temas visuales, avatares e idioma configurables desde Ajustes.",
      "sync.statThemes": "Paletas de color",
      "sync.statAvatars": "Avatares ilustrados",
      "sync.statLangsVal": "Español o inglés",
      "sync.statLangs": "Idioma",

      "download.title": "Booky para Android",
      "download.dateLabel": "Fecha",
      "download.sizeLabel": "Peso",
      "download.minLabel": "Sistema",
      "download.cta": "Descargar APK",
      "download.pendingCta": "APK próximamente",
      "download.pendingNote":
        "La APK todavía no está publicada. Cuando esté disponible, vas a poder descargarla desde acá.",
      "download.changelogTitle": "Novedades de esta versión",
      "install.title": "Cómo instalar la APK en Android",
      "install.intro":
        "Booky se distribuye de forma directa mediante archivo APK. Seguí estos pasos la primera vez:",
      "install.s1Title": "Descargá el archivo",
      "install.s1Desc":
        "Tocá el botón de descarga para guardar el archivo <code>.apk</code> en tu teléfono.",
      "install.s2Title": "Permití orígenes desconocidos",
      "install.s2Desc":
        "Al abrir el archivo, Android te pedirá habilitar la instalación desde tu navegador o gestor de archivos.",
      "install.s3Title": "Instalá y empezá a leer",
      "install.s3Desc":
        "Completá la instalación, abrí Booky y elegí tu avatar y tema favorito. No necesitás cuenta para empezar.",
      "install.updateTitle": "¿Ya tenés una versión anterior?",
      "install.updateDesc":
        "Podés instalar la nueva APK encima de la anterior sin perder tu biblioteca, sesiones ni logros.",
      "footer.by": "Desarrollado por"
    },
    en: {
      pageTitle: "Booky — Your personal reading companion",
      "nav.features": "Features",
      "nav.sync": "Offline & cloud",
      "nav.download": "Download",
      "hero.eyebrow": "Your reading companion",
      "hero.title": "Your library, <em>every page</em> at your pace.",
      "hero.subtitle":
        "Log and track your physical books, ebooks, and audiobooks without relying on internet. When you're online, search titles and sync your progress with Google Drive.",
      "hero.ctaPrimary": "Download APK",
      "hero.ctaSecondary": "How to install",
      "theme.classic": "Classic",
      "theme.forest": "Forest",
      "theme.midnight": "Midnight",

      "app.syncOk": "Synced",
      "app.fmtPhysical": "Physical",
      "app.fmtDigital": "Digital",
      "app.fmtAudio": "Audio",

      "app.home.greeting": "Hi, Mauro",
      "app.home.featuredProg": "Page 340 of 1248 · Ch. 24 of 89",
      "app.home.featuredLast": "Last read yesterday",
      "app.home.continueBtn": "Continue reading",
      "app.home.inProgress": "In progress",
      "app.home.myBooks": "My books",
      "app.home.paused": "Paused",
      "app.home.collections": "Collections",
      "app.home.itineraries": "Reading itineraries",
      "app.home.wishlist": "Wishlist",

      "app.search.screenTitle": "Search",
      "app.search.placeholder": "Search by title or ISBN",
      "app.search.libraryTitle": "In your library (24)",
      "app.search.collectionsTitle": "Collections (6)",
      "app.search.books3": "3 books",
      "app.search.books5": "5 books",
      "app.search.gFantasy": "Fantasy",
      "app.search.gScifi": "Sci-Fi",
      "app.search.gFiction": "Fiction",
      "app.search.gNovel": "Novel",

      "app.stats.screenTitle": "Statistics",
      "app.stats.generalTitle": "Overall activity",
      "app.stats.pagesToday": "Pages read today",
      "app.stats.kStreak": "Current streak",
      "app.stats.streakVal": "12 days",
      "app.stats.kBest": "Best streak",
      "app.stats.bestVal": "21 days",
      "app.stats.achTitle": "Achievements",
      "app.stats.achSub": "18 of 22 unlocked",
      "app.stats.achNew": "4 new",
      "app.stats.viewAch": "View achievements",
      "app.stats.forecastNote": "🔥 At this pace, you could finish this book in 49 days",
      "app.stats.periodTitle": "Period summary",
      "app.stats.r7d": "Last 7 days",
      "app.stats.r30d": "Last 30 days",
      "app.stats.rMonth": "By month",
      "app.stats.pagesPeriod": "Pages read",
      "app.stats.added": "Books added",
      "app.stats.finished": "Books finished",
      "app.stats.ritualTitle": "Evening ritual",
      "app.stats.ritualDesc": "Based on your logged sessions in this period, the afternoon is your favorite time to read.",
      "app.stats.sessionsTitle": "Reading sessions",
      "app.stats.sTotal": "Total sessions",
      "app.stats.sPages": "Pages per session",
      "app.stats.sTime": "* Reading time",
      "app.stats.sAvg": "* Avg per session",
      "app.stats.sFootnote": "* Only includes reading sessions with tracked time.",
      "app.stats.heatmapTitle": "Daily activity",
      "app.stats.heatmapSummary": "837 pages read in selected period (avg: 28 pages/day)",

      "app.settings.screenTitle": "Settings",
      "app.settings.profileTitle": "Profile",
      "app.settings.appearanceLbl": "APPEARANCE",
      "app.settings.langLbl": "LANGUAGE",
      "app.settings.langVal": "English",
      "app.settings.helpTitle": "Help & tour",
      "app.settings.helpDesc": "Review Booky's main features whenever you need.",
      "app.settings.tourBtn": "Start tour",
      "app.settings.accountTitle": "Account & sync",
      "app.settings.syncOk": "Sync up to date",
      "app.settings.syncTime": "Last synced: Dec 03, 9:25",
      "app.settings.syncNow": "Sync now",
      "app.settings.filesTitle": "Files",
      "app.settings.filesDesc": "Stored on device or backed up to cloud.",
      "app.settings.filesTotal": "6 files (2.4 MB total)",
      "app.settings.filesCloud": "6 in cloud",
      "app.settings.filesLocal": "0 local only",
      "app.settings.manageFiles": "Manage storage",
      "app.settings.backupTitle": "Data & backup",
      "app.settings.backupDesc": "Export your library to move to another device or import a previous backup.",
      "app.settings.exportBtn": "Export data",
      "app.settings.importBtn": "Import data",
      "app.settings.versionTitle": "Version",
      "app.settings.changesBtn": "View changelog",

      "preview.tabHome": "Home",
      "preview.tabSearch": "Search",
      "preview.tabStats": "Stats",
      "preview.tabSettings": "Settings",
      "preview.caption": "Interactive preview: switch between tabs on the phone and try all 6 themes.",

      "features.kicker": "Built for readers",
      "features.title": "Everything that stays with your reading",
      "features.subtitle":
        "From paperbacks to audiobooks, log every reading session in the way that fits each book best.",
      "features.f1Title": "Physical, digital, audiobooks & anthologies",
      "features.f1Desc":
        "Track progress by pages, percentage, chapters, or audio minutes. Reading a short-story collection? Mark each story individually.",
      "features.f2Title": "Reading cycles & rereads",
      "features.f2Desc":
        "Pause a book anytime or reread your favorites. Each cycle keeps its own sessions and notes without erasing past history.",
      "features.f3Title": "Collections & itineraries",
      "features.f3Desc":
        "Group books into custom collections or build step-by-step reading itineraries for your next goals, tracking progress until you finish them all.",
      "features.f4Title": "Reading mode with timer",
      "features.f4Desc":
        "Start an open stopwatch or set a countdown timer for each session. Make the most of your free time and build a daily reading habit.",
      "features.f5Title": "Daily streaks & achievements",
      "features.f5Desc":
        "Keep your streak alive by reading every day and unlock achievements across different actions—with tiered medals that level up as you progress.",
      "features.f6Title": "Shareable summaries",
      "features.f6Desc":
        "Create visual summaries of your overall stats, or celebrate finishing a book, audiobook, collection, or itinerary with its own metrics.",

      "bento.fPhysTitle": "Physical",
      "bento.fPhysDesc": "Pages read",
      "bento.fDigTitle": "Digital",
      "bento.fDigDesc": "Percentage or chapters",
      "bento.fAudTitle": "Audiobook",
      "bento.fAudDesc": "Hours and minutes",
      "bento.fAnthTitle": "Anthologies",
      "bento.fAnthDesc": "Story by story",
      "bento.streakTitle": "Daily streak",
      "bento.streakSub": "Track your consistency day by day",
      "bento.achTitle": "Tiered achievements",
      "bento.achSub": "Unlockable on every milestone",
      "bento.share1": "Overall stats",
      "bento.share1Sub": "Pages, hours & streaks",
      "bento.share2": "Books & audiobooks",
      "bento.share2Sub": "Summary on completion",
      "bento.share3": "Collections",
      "bento.share3Sub": "Shelf metrics",
      "bento.share4": "Itineraries",
      "bento.share4Sub": "Path recap",

      "sync.kicker": "Offline & cloud",
      "sync.title": "Your books always ready, online or off",
      "sync.subtitle":
        "Your library stays saved on your phone so you can read offline. With internet you can search and auto-fill book details; and by linking your Google account, you enable cloud backup and sync across devices.",
      "sync.p1Title": "Use it offline",
      "sync.p1Desc":
        "Add books manually, log reading sessions, check your stats, and export a backup copy straight to your device.",
      "sync.p2Title": "Online search & auto-fill",
      "sync.p2Desc":
        "With internet, search by title or author—or scan a book's barcode to fill in its cover and synopsis in seconds.",
      "sync.p3Title": "Google account & sync",
      "sync.p3Desc":
        "Link your Google account to back up your data and covers to Google Drive and keep your library synced across devices.",
      "pers.kicker": "Made for you",
      "pers.title": "Customize your reading space",
      "pers.desc":
        "Pick an illustrated avatar for your profile, switch between 6 color palettes to match your day, and use Booky in Spanish or English.",
      "sync.cardTitle": "Your reader profile",
      "sync.cardSub": "Visual themes, avatars, and language options in Settings.",
      "sync.statThemes": "Color palettes",
      "sync.statAvatars": "Illustrated avatars",
      "sync.statLangsVal": "Spanish or English",
      "sync.statLangs": "Language",

      "download.title": "Booky for Android",
      "download.dateLabel": "Released",
      "download.sizeLabel": "Size",
      "download.minLabel": "OS",
      "download.cta": "Download APK",
      "download.pendingCta": "APK coming soon",
      "download.pendingNote":
        "The APK isn't published yet. Once uploaded, you'll be able to download it here.",
      "download.changelogTitle": "What's in this release",
      "install.title": "How to install the APK on Android",
      "install.intro":
        "Booky is distributed directly as an Android APK. Follow these steps the first time you install:",
      "install.s1Title": "Download the file",
      "install.s1Desc":
        "Tap the download button to save the <code>.apk</code> file to your phone.",
      "install.s2Title": "Allow unknown apps",
      "install.s2Desc":
        "When opening the file, Android will prompt you to allow installs from your browser or file manager.",
      "install.s3Title": "Install & start reading",
      "install.s3Desc":
        "Finish the installation, open Booky, and pick your avatar and favorite theme. No account required to start.",
      "install.updateTitle": "Already have an older version?",
      "install.updateDesc":
        "You can install the new APK right over the previous one without losing your library, sessions, or achievements.",
      "footer.by": "Built by"
    }
  };

  const HEADER_ICONS = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path></svg>`,
    stats: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"></path><path d="M18 17V9"></path><path d="M13 17V5"></path><path d="M8 17v-3"></path></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>`
  };

  const release = window.BOOKY_RELEASE || {
    version: "2026.10.26",
    buildDate: "2026-10-26",
    minAndroid: "Android 8.0+",
    packageId: "com.mmontenegro.Booky",
    size: "—",
    apkAvailable: false,
    apkUrl: "#",
    fileName: "booky.apk",
    notesEs: [],
    notesEn: []
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "es" || paramLang === "en") return paramLang;
    const saved = localStorage.getItem("booky-lang");
    if (saved === "es" || saved === "en") return saved;
    return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
  }

  let currentLang = getInitialLang();
  let currentTab = "home";

  function updateAppHeader(tab) {
    const header = document.getElementById("appScreenHeader");
    const fab = document.getElementById("phoneFab");
    if (header) header.hidden = true;
    if (fab) fab.hidden = !(tab === "home" || tab === "search");
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("booky-lang", lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].includes("<code>") || dict[key].includes("<em>")) {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    updateAppHeader(currentTab);
    updatePhoneThemeLabel(currentPhoneTheme, lang);
    renderRelease(lang);
  }

  function renderRelease(lang) {
    const dict = I18N[lang];
    const versionTag = `v${release.version}`;

    document.getElementById("releaseVersionBadge").textContent = versionTag;
    const phoneVer = document.getElementById("phoneVersionBadge");
    if (phoneVer) phoneVer.textContent = versionTag;
    document.getElementById("releasePackage").textContent = release.packageId;
    document.getElementById("releaseDate").textContent = release.buildDate;
    document.getElementById("releaseSize").textContent = release.size;
    document.getElementById("releaseAndroid").textContent = release.minAndroid;

    const downloadBtn = document.getElementById("downloadApkBtn");
    const downloadBtnText = document.getElementById("downloadBtnText");
    const statusNote = document.getElementById("releaseStatusNote");

    if (release.apkAvailable && release.apkUrl && release.apkUrl !== "#") {
      downloadBtn.href = release.apkUrl;
      downloadBtn.setAttribute("download", release.fileName || "booky.apk");
      downloadBtn.classList.remove("is-disabled");
      downloadBtn.removeAttribute("aria-disabled");
      downloadBtnText.textContent = `${dict["download.cta"]} (${versionTag})`;
      statusNote.hidden = true;
    } else {
      downloadBtn.href = "#download";
      downloadBtn.removeAttribute("download");
      downloadBtn.classList.add("is-disabled");
      downloadBtn.setAttribute("aria-disabled", "true");
      downloadBtnText.textContent = `${dict["download.pendingCta"]} (${versionTag})`;
      statusNote.textContent = dict["download.pendingNote"];
      statusNote.hidden = false;
    }

    const notes = lang === "en" ? release.notesEn : release.notesEs;
    const list = document.getElementById("changelogList");
    list.innerHTML = "";
    (notes || []).forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
  }

  let currentPhoneTheme = "Classic";

  function updatePhoneThemeLabel(phoneTheme, lang) {
    const el = document.getElementById("phoneThemeName");
    if (!el) return;
    const dict = I18N[lang];
    const map = {
      Classic: dict["theme.classic"] || "Classic",
      Rose: "Rose",
      Lila: "Lila",
      Green: dict["theme.forest"] || "Forest",
      Night: dict["theme.midnight"] || "Midnight",
      Acqua: "Acqua"
    };
    el.textContent = map[phoneTheme] || phoneTheme;
  }

  function setPhoneTheme(phoneTheme) {
    currentPhoneTheme = phoneTheme;
    const phoneScreen = document.getElementById("phoneScreen");
    if (!phoneScreen) return;
    phoneScreen.setAttribute("data-phone-theme", phoneTheme);
    document.querySelectorAll("[data-pick-theme]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-pick-theme") === phoneTheme);
    });
    updatePhoneThemeLabel(phoneTheme, currentLang);
  }

  document.querySelectorAll("[data-pick-theme]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const picked = btn.getAttribute("data-pick-theme");
      if (picked) setPhoneTheme(picked);
    });
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        applyLanguage(lang);
      }
    });
  });

  document.querySelectorAll(".app-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-tab");
      if (!target) return;
      currentTab = target;
      document.querySelectorAll(".app-tab").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      document.querySelectorAll(".app-panel").forEach((panel) => {
        panel.classList.toggle("is-active", panel.getAttribute("data-panel") === target);
      });
      updateAppHeader(target);
      const viewport = document.getElementById("appViewport");
      if (viewport) viewport.scrollTop = 0;
    });
  });

  document.getElementById("downloadApkBtn").addEventListener("click", (e) => {
    if (!release.apkAvailable || !release.apkUrl || release.apkUrl === "#") {
      e.preventDefault();
    }
  });

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initScrollReveals() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    document.documentElement.classList.add("js-anim");

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  setPhoneTheme("Classic");
  applyLanguage(currentLang);
  initScrollReveals();
})();
