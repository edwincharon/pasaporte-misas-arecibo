# Pasaporte de Misas · app web (PWA)

App para que los niños de catequesis sellen su asistencia a misa durante 2027.
Funciona en cualquier celular y se puede instalar en la pantalla de inicio, sin App Store.

## Qué incluye
- `index.html`: toda la app (calendario 2027, sellos, Aprende, modo catequista).
- `manifest.webmanifest` y los íconos: permiten instalarla como app.
- `sw.js`: hace que funcione sin conexión después de la primera visita.

## Frase secreta y PIN
Ya vienen configurados (PIN del catequista: el que acordaste). Si algún día quieres cambiarlos, están en estas dos líneas de `index.html`:
- `const SECRET='PASAPORTE-ARECIBO-2027';` → una frase secreta propia. De ella salen los códigos de cada misa.
- `const PIN='2027';` → el PIN del modo catequista.

Si cambias la frase secreta después de empezar, los códigos cambian, pero los sellos ya ganados se conservan.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo (por ejemplo, `pasaporte-misas`) y sube estos archivos.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. En unos minutos tendrás la dirección `https://TU-USUARIO.github.io/pasaporte-misas/`.
4. Si usas dominio propio, añádelo en Settings → Pages → Custom domain.

## Cómo se usa
- **Niños**: abren la app, escriben sus datos en Inicio y la instalan (Compartir → "Añadir a pantalla de inicio" en iPhone; menú ⋮ → "Instalar app" en Android).
- **Al final de cada misa**: el catequista abre Catequista, entra con el PIN, elige la celebración y muestra el QR o dice el código de 4 letras. El niño escanea el QR con la cámara o escribe el código en su pasaporte.
- **Copia de seguridad**: los sellos se guardan en el teléfono. En Inicio → Copia de seguridad el niño puede copiar un código para restaurarlos en otro teléfono.

## Límites de esta versión
- Los sellos viven en cada teléfono: el catequista no ve un listado de su grupo. Para eso hace falta una base de datos (por ejemplo, Firebase o Supabase) y cuentas.
- La frase secreta está dentro del código de la página; alguien con conocimientos podría encontrarla. Para una catequesis es suficiente; para algo más estricto, los códigos deben validarse en un servidor.
- Datos de menores: pide solo nombre y grupo, con permiso de los padres, y consulta las normas de la diócesis.
