# Booky Landing Page

Landing page bilingüe (ES/EN) para presentar **Booky** y distribuir la APK de Android en `https://mauromontenegro.github.io/booky/`.

## Cómo actualizar la APK en cada nueva versión

1. Editá [`release.js`](./release.js):
   - Cambiá `version`, `buildDate` y `size`.
   - Poné `apkAvailable: true`.
   - Indicá la URL directa del asset en `apkUrl` (por ejemplo, desde GitHub Releases) y actualizá `notesEs` / `notesEn`.
