/**
 * Casitask APK Release Configuration
 * ----------------------------------
 * Para publicar una nueva versión:
 * 1. Subí el archivo .apk a GitHub Releases (mauromontenegro/casitask-releases).
 * 2. Actualizá `version`, `buildDate`, `size`, `apkUrl` y `apkAvailable: true`.
 * 3. Actualizá `notesEs` y `notesEn` con los cambios de la versión.
 */
window.CASITASK_RELEASE = {
  version: "2026.12.03",
  buildDate: "2026-12-03",
  minAndroid: "Android 7.0+",
  packageId: "com.mauromontenegro.casitask",
  size: "48 MB",
  apkAvailable: true,
  apkUrl: "https://github.com/mauromontenegro/casitask-releases/releases/download/v2026.12.03/app-release.apk",
  fileName: "app-release.apk",
  notesEs: [
    "Los indicadores de las tareas ocupan menos espacio y dejan más lugar para el título.",
    "Ahora la app muestra cuándo hay una nueva versión y permite consultar sus novedades y acceder a la descarga.",
    "Para instalar esta versión, desinstalá la APK anterior y luego instalá la nueva."
  ],
  notesEn: [
    "Task indicators take up less space, leaving more room for the title.",
    "The app now shows when a new version is available and lets you view what's new and access the download.",
    "To install this version, uninstall the previous APK and then install the new one."
  ]
};
