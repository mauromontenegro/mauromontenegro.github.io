(function () {
  const I18N = {
    es: {
      pageTitle: "Casitask — Tu organizador para las tareas en casa",
      "nav.back": "← Volver al portfolio",
      "nav.features": "Funciones",
      "nav.download": "Descargar",
      "hero.platform": "Android APK · Claro y Oscuro",
      "hero.titleLead": "Tu organizador para",
      "hero.rotatePhrases": [
        "las tareas en casa.",
        "las compras del súper.",
        "los pagos del mes.",
        "el día a día en familia."
      ],
      "hero.subtitle":
        "Organizá las tareas, recordatorios y listas de compras de tu casa en un solo lugar, compartido con quienes viven o colaboran con vos.",
      "hero.ctaPrimary": "Descargar APK",
      "hero.ctaSecondary": "Ver cómo instalar",
      "meta.android": "Requisito",
      "meta.size": "Tamaño",
      "meta.sync": "Sincronización",
      "meta.syncValue": "Tiempo real",
      "hero.h1Title": "Hogares compartidos con roles",
      "hero.h1Desc": "Administrá uno o más hogares e invitá miembros desde tu cuenta.",
      "hero.h2Title": "Recordatorios locales y push",
      "hero.h2Desc": "Avisos puntuales para que no se venza ningún pago o tarea.",
      "hero.h3Title": "Listas de compras y widgets",
      "hero.h3Desc": "Tachá ítems en tiempo real y mirá tus pendientes desde el inicio.",

      "app.homeName": "Mi casa",
      "app.kindTask": "Tarea",
      "app.kindMilestone": "Hito",
      "app.home.greeting": "Hola, Mauro Montenegro",
      "app.home.context": "Mi casa · Administrador",
      "app.home.members": "1 miembro",
      "app.home.invites": "1 invitación pendiente",
      "app.home.manageBtn": "Gestionar hogar",
      "app.home.homesBtn": "Mis hogares",
      "app.home.briefTitle": "1 tarea vencida",
      "app.home.briefBody": "Hay tareas que necesitan atención antes de seguir con el día.",
      "app.home.annToday": "Tareas para hoy",
      "app.home.annLists": "Listas abiertas",
      "app.home.agenda": "Agenda inmediata",
      "app.home.overdueGroup": "Vencidas",
      "app.home.todayGroup": "Hoy",
      "app.home.t1": "Pagar expensas",
      "app.home.t2": "Limpiar filtro de aire",
      "app.home.upcoming": "Próximas",
      "app.home.t3": "Cargar combustible",
      "app.home.t4": "Renovar seguro",
      "app.home.shopping": "Compras pendientes",

      "app.tasks.newBtn": "Nueva tarea o hito",
      "app.tasks.search": "Título o descripción",
      "app.tasks.overdue": "Vencida",
      "app.tasks.pending": "Pendiente",
      "app.tasks.everyone": "Todos",

      "app.shopping.input": "Busca o crea una lista",
      "app.shopping.activeTitle": "Pendientes (2)",
      "app.shopping.l1": "Supermercado",
      "app.shopping.d1": "Creada el 02/12/2026 · Modificada hace 2 minutos",
      "app.shopping.l2": "Ferretería",
      "app.shopping.d2": "Creada el 02/12/2026 · Modificada hace 1 minuto",

      "app.settings.screenTitle": "Configuración",
      "app.settings.themeLabel": "Tema",
      "app.settings.themeDesc": "Elegí cómo querés ver Casitask en este dispositivo.",
      "app.settings.sys": "Sistema",
      "app.settings.light": "Claro",
      "app.settings.dark": "Oscuro",
      "app.settings.versionTitle": "Versión 2026.12.01",
      "app.settings.buildNum": "Compilación 2",
      "app.settings.changelogBtn": "Ver cambios",
      "app.settings.sessionTitle": "Sesión",
      "app.settings.signedAs": "Ingresaste como",
      "app.settings.signOut": "Cerrar sesión",

      "preview.tabHome": "Home",
      "preview.tabTasks": "Tareas",
      "preview.tabShopping": "Compras",
      "preview.tabSettings": "Config.",
      "preview.caption": "Vista previa interactiva · Elegí una pestaña y desplazate para ver cada pantalla.",

      "features.kicker": "Pensada para la convivencia",
      "features.title": "Todo lo que pasa en casa, en orden",
      "features.subtitle":
        "Sin ruido corporativo ni tableros complejos. Superficies claras, estados visibles y acciones rápidas.",
      "features.f1Title": "Múltiples hogares y miembros",
      "features.f1Desc":
        "Creá hogares distintos (tu casa, un departamento compartido o el de un familiar), invitá miembros y gestioná roles.",
      "features.f2Title": "Tareas simples y recurrentes",
      "features.f2Desc":
        "Organizá pagos, mantenimientos y trámites con categorías, responsables opcionales y vencimientos claros.",
      "features.f3Title": "Listas de compras compartidas",
      "features.f3Desc":
        "Anotá lo que falta, tachá al instante en el súper y duplicá listas habituales sin volver a empezar.",
      "features.f4Title": "Widgets nativos de Android",
      "features.f4Desc":
        "Consultá tareas pendientes y compras abiertas directo desde la pantalla de inicio con widgets redimensionables.",
      "features.f5Title": "Recordatorios puntuales",
      "features.f5Desc":
        "Avisos locales exactos y notificaciones push para que no se pase ningún vencimiento importante del hogar.",
      "features.f6Title": "Acceso con Google y sincronización",
      "features.f6Desc":
        "Iniciá sesión con tu cuenta de Google y mantené todo sincronizado en tiempo real entre los miembros de tu casa.",
      "download.title": "Casitask para Android",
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
        "Casitask se distribuye de forma directa mediante archivo APK. Seguí estos pasos la primera vez:",
      "install.s1Title": "Descargá el archivo",
      "install.s1Desc":
        "Tocá el botón de descarga para guardar el archivo <code>.apk</code> en tu teléfono.",
      "install.s2Title": "Permití orígenes desconocidos",
      "install.s2Desc":
        "Al abrir el archivo, habilitá la instalación desde tu navegador o gestor de archivos cuando Android te lo pida.",
      "install.s3Title": "Instalá e iniciá sesión",
      "install.s3Desc":
        "Completá la instalación, abrí Casitask e ingresá con tu cuenta de Google.",
      "install.updateTitle": "¿Ya tenés una versión anterior?",
      "install.updateDesc":
        "Podés instalar la nueva APK encima de la anterior sin perder tu sesión ni tus datos sincronizados.",
      "footer.by": "Desarrollado por",
      "footer.stack": "Expo · React Native · Supabase"
    },
    en: {
      pageTitle: "Casitask — Your home task & household organizer",
      "nav.back": "← Back to portfolio",
      "nav.features": "Features",
      "nav.download": "Download",
      "hero.platform": "Android APK · Light & Dark",
      "hero.titleLead": "Your organizer for",
      "hero.rotatePhrases": [
        "home tasks.",
        "grocery runs.",
        "household bills.",
        "shared living."
      ],
      "hero.subtitle":
        "Organize chores, reminders, and shopping lists for your home in one shared place—built for daily life.",
      "hero.ctaPrimary": "Download APK",
      "hero.ctaSecondary": "See install steps",
      "meta.android": "Requires",
      "meta.size": "Size",
      "meta.sync": "Sync",
      "meta.syncValue": "Real-time",
      "hero.h1Title": "Shared homes with roles",
      "hero.h1Desc": "Manage one or more homes and invite members from your account.",
      "hero.h2Title": "Local & push reminders",
      "hero.h2Desc": "Timely alerts so bills and chores never slip past their due date.",
      "hero.h3Title": "Shopping lists & widgets",
      "hero.h3Desc": "Check off items in real time and view tasks on your home screen.",

      "app.homeName": "My home",
      "app.kindTask": "Task",
      "app.kindMilestone": "Milestone",
      "app.home.greeting": "Hi, Mauro Montenegro",
      "app.home.context": "My home · Admin",
      "app.home.members": "1 member",
      "app.home.invites": "1 pending invitation",
      "app.home.manageBtn": "Manage home",
      "app.home.homesBtn": "My homes",
      "app.home.briefTitle": "1 overdue task",
      "app.home.briefBody": "There are tasks that need attention before moving on.",
      "app.home.annToday": "Tasks today",
      "app.home.annLists": "Open lists",
      "app.home.agenda": "Immediate agenda",
      "app.home.overdueGroup": "Overdue",
      "app.home.todayGroup": "Today",
      "app.home.t1": "Pay building fees",
      "app.home.t2": "Clean AC filter",
      "app.home.upcoming": "Upcoming",
      "app.home.t3": "Refuel car",
      "app.home.t4": "Renew insurance",
      "app.home.shopping": "Pending shopping",

      "app.tasks.newBtn": "New task or milestone",
      "app.tasks.search": "Title or description",
      "app.tasks.overdue": "Overdue",
      "app.tasks.pending": "Pending",
      "app.tasks.everyone": "Everyone",

      "app.shopping.input": "Search or create a list",
      "app.shopping.activeTitle": "Pending (2)",
      "app.shopping.l1": "Supermarket",
      "app.shopping.d1": "Created 02/12/2026 · Updated 2 min ago",
      "app.shopping.l2": "Hardware store",
      "app.shopping.d2": "Created 02/12/2026 · Updated 1 min ago",

      "app.settings.screenTitle": "Settings",
      "app.settings.themeLabel": "Theme",
      "app.settings.themeDesc": "Choose how you want Casitask to look on this device.",
      "app.settings.sys": "System",
      "app.settings.light": "Light",
      "app.settings.dark": "Dark",
      "app.settings.versionTitle": "Version 2026.12.01",
      "app.settings.buildNum": "Build 2",
      "app.settings.changelogBtn": "View changelog",
      "app.settings.sessionTitle": "Session",
      "app.settings.signedAs": "Signed in as",
      "app.settings.signOut": "Sign out",

      "preview.tabHome": "Home",
      "preview.tabTasks": "Tasks",
      "preview.tabShopping": "Shopping",
      "preview.tabSettings": "Settings",
      "preview.caption": "Interactive preview · Select a tab and scroll to explore each screen.",

      "features.kicker": "Built for shared living",
      "features.title": "Everything at home, in order",
      "features.subtitle":
        "No corporate clutter or bloated dashboards. Paper-warm surfaces, clear status indicators, and quick actions.",
      "features.f1Title": "Multiple homes & members",
      "features.f1Desc":
        "Create separate homes (your place, a shared apartment, or a relative's home), invite members, and manage roles.",
      "features.f2Title": "Simple & recurring tasks",
      "features.f2Desc":
        "Track bills, maintenance, and errands with categories, optional assignees, and clear due dates.",
      "features.f3Title": "Shared shopping lists",
      "features.f3Desc":
        "Jot down what's missing, check items off at the store in real time, and duplicate regular lists in one tap.",
      "features.f4Title": "Native Android widgets",
      "features.f4Desc":
        "Check pending tasks and open shopping items right from your Android home screen with resizable widgets.",
      "features.f5Title": "Timely reminders",
      "features.f5Desc":
        "Exact local alarms and push notifications so important household deadlines never slip through the cracks.",
      "features.f6Title": "Google sign-in & real-time sync",
      "features.f6Desc":
        "Sign in with your Google account and keep every list, task, and home synced in real time.",
      "download.title": "Casitask for Android",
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
        "Casitask is distributed directly as an Android APK. Follow these steps the first time you install:",
      "install.s1Title": "Download the file",
      "install.s1Desc":
        "Tap the download button to save the <code>.apk</code> file to your phone.",
      "install.s2Title": "Allow unknown apps",
      "install.s2Desc":
        "When opening the file, Android will prompt you to allow app installs from your browser or file manager.",
      "install.s3Title": "Install & sign in",
      "install.s3Desc":
        "Finish the installation, open Casitask, and sign in with your Google account.",
      "install.updateTitle": "Already have an older version?",
      "install.updateDesc":
        "You can install the new APK right over the previous one without losing your session or synced data.",
      "footer.by": "Built by",
      "footer.stack": "Expo · React Native · Supabase"
    }
  };

  const HEADER_ICONS = {
    tasks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 17 2 2 4-4"></path><path d="m3 7 2 2 4-4"></path><path d="M13 6h8"></path><path d="M13 12h8"></path><path d="M13 18h8"></path></svg>`,
    shopping: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"></circle><circle cx="19" cy="21" r="1"></circle><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>`
  };

  const release = window.CASITASK_RELEASE || {
    version: "2026.12.01",
    buildDate: "2026-12-01",
    minAndroid: "Android 7.0+",
    packageId: "com.mauromontenegro.casitask",
    size: "115 MB",
    apkAvailable: false,
    apkUrl: "#",
    fileName: "casitask.apk",
    notesEs: [],
    notesEn: []
  };

  function getInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "es" || paramLang === "en") return paramLang;
    const saved = localStorage.getItem("casitask-lang");
    if (saved === "es" || saved === "en") return saved;
    return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
  }

  let currentLang = getInitialLang();
  let currentTab = "home";

  function updateAppHeader(tab, lang) {
    const dict = I18N[lang];
    const logo = document.getElementById("appHeaderLogo");
    const plate = document.getElementById("appHeaderPlate");
    const title = document.getElementById("appHeaderTitle");
    const sub = document.getElementById("appHeaderSub");

    if (tab === "home") {
      logo.hidden = false;
      plate.hidden = true;
      title.textContent = "Casitask";
      sub.hidden = true;
    } else {
      logo.hidden = true;
      plate.hidden = false;
      plate.innerHTML = HEADER_ICONS[tab] || "";
      const titleKey =
        tab === "tasks"
          ? "preview.tabTasks"
          : tab === "shopping"
            ? "preview.tabShopping"
            : "app.settings.screenTitle";
      title.textContent = dict[titleKey];
      sub.textContent = dict["app.homeName"];
      sub.hidden = false;
    }
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("casitask-lang", lang);
    document.documentElement.lang = lang;

    const dict = I18N[lang];
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        if (dict[key].includes("<code>")) {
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

    updateAppHeader(currentTab, lang);
    resetHeroRotation(lang);
    renderRelease(lang);
  }

  function renderRelease(lang) {
    const dict = I18N[lang];
    const versionTag = `v${release.version}`;

    const heroVersion = document.getElementById("heroVersion");
    if (heroVersion) heroVersion.textContent = versionTag;
    document.getElementById("releaseVersionBadge").textContent = versionTag;
    document.getElementById("releasePackage").textContent = release.packageId;
    document.getElementById("releaseDate").textContent = release.buildDate;
    document.getElementById("releaseSize").textContent = release.size;
    document.getElementById("metaSize").textContent = release.size;
    document.getElementById("releaseAndroid").textContent = release.minAndroid;
    document.getElementById("metaAndroid").textContent = release.minAndroid;

    const downloadBtn = document.getElementById("downloadApkBtn");
    const downloadBtnText = document.getElementById("downloadBtnText");
    const statusNote = document.getElementById("releaseStatusNote");

    if (release.apkAvailable && release.apkUrl) {
      downloadBtn.href = release.apkUrl;
      downloadBtn.setAttribute("download", release.fileName || "casitask.apk");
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

  function syncSettingsThemeSegment(theme) {
    const segs = document.querySelectorAll(".theme-segmented .seg-item");
    if (segs.length === 3) {
      segs[0].classList.remove("is-active");
      segs[1].classList.toggle("is-active", theme === "light");
      segs[2].classList.toggle("is-active", theme === "dark");
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("casitask-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const theme = saved || (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
    syncSettingsThemeSegment(theme);
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("casitask-theme", next);
    syncSettingsThemeSegment(next);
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
      updateAppHeader(target, currentLang);
      const viewport = document.getElementById("appViewport");
      if (viewport) viewport.scrollTop = 0;
    });
  });

  document.getElementById("downloadApkBtn").addEventListener("click", (e) => {
    if (!release.apkAvailable) {
      e.preventDefault();
    }
  });

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let rotateIndex = 0;
  let rotateTimer = null;

  function resetHeroRotation(lang) {
    const el = document.getElementById("heroRotate");
    if (!el) return;
    const phrases = I18N[lang]["hero.rotatePhrases"] || [];
    rotateIndex = 0;
    el.classList.remove("is-exiting", "is-entering");
    el.textContent = phrases[0] || "";
  }

  function startHeroRotation() {
    if (prefersReducedMotion) return;
    const el = document.getElementById("heroRotate");
    if (!el) return;
    if (rotateTimer) clearInterval(rotateTimer);

    rotateTimer = setInterval(() => {
      if (document.hidden) return;
      const phrases = I18N[currentLang]["hero.rotatePhrases"] || [];
      if (phrases.length < 2) return;

      el.classList.add("is-exiting");
      setTimeout(() => {
        rotateIndex = (rotateIndex + 1) % phrases.length;
        el.classList.remove("is-exiting");
        el.classList.add("is-entering");
        el.textContent = phrases[rotateIndex];
        void el.offsetWidth;
        el.classList.remove("is-entering");
      }, 240);
    }, 3400);
  }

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

  initTheme();
  applyLanguage(currentLang);
  initScrollReveals();
  startHeroRotation();
})();
