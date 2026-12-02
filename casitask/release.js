/**
 * Casitask APK Release Configuration
 * ----------------------------------
 * Para publicar una nueva versión:
 * 1. Subí el archivo .apk a GitHub Releases (mauromontenegro/casitask-releases).
 * 2. Actualizá `version`, `buildDate`, `size`, `apkUrl` y `apkAvailable: true`.
 * 3. Actualizá `notesEs` y `notesEn` con los cambios de la versión.
 */
window.CASITASK_RELEASE = {
  version: "2026.12.01",
  buildDate: "2026-12-01",
  minAndroid: "Android 8.0+",
  packageId: "com.mauromontenegro.casitask",
  size: "48 MB",
  apkAvailable: true,
  apkUrl: "https://github.com/mauromontenegro/casitask-releases/releases/download/v2026.12.01/app-release.apk",
  fileName: "app-release.apk",
  notesEs: [
    "Gestión de múltiples hogares con roles de Administrador y Miembro.",
    "Tareas simples y recurrentes con categorías, responsables y recordatorios locales.",
    "Listas de compras compartidas con sincronización en tiempo real.",
    "Widgets nativos de Android para Tareas y Compras.",
    "Tema claro y oscuro automático según el sistema."
  ],
  notesEn: [
    "Multi-home management with Admin and Member roles.",
    "Simple and recurring tasks with categories, assignees, and local reminders.",
    "Shared shopping lists with real-time sync.",
    "Native Android home screen widgets for Tasks and Shopping.",
    "Automatic light and dark theme matching system preferences."
  ]
};
