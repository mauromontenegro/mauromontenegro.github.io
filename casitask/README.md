# Casitask Landing Page

Landing page bilingüe (ES/EN) para presentar **Casitask** y distribuir la APK de Android en `https://mauromontenegro.github.io/casitask/`.

## Cómo actualizar la APK en cada nueva versión

1. Editá [`release.js`](./release.js):
   - Cambiá `version`, `buildDate` y `size`.
   - Poné `apkAvailable: true`.
   - Indicá la ruta o URL en `apkUrl` y actualizá `notesEs` / `notesEn`.

### Publicar mediante GitHub Releases

- La APK `2026.12.01` pesa 115 MB, por encima del límite de 100 MB por archivo del repositorio Git. No la copies a `downloads/`.
- Creá un Release en el repositorio elegido y adjuntá la APK como asset.
- En `release.js`, pegá la URL directa del asset en `apkUrl` y cambiá `apkAvailable` a `true` solo después de comprobar que la descarga funciona.
