# Pasaporte de Misas · app web (PWA)

App para que los niños de catequesis sellen su asistencia a misa durante 2027.
Funciona en cualquier celular y se puede instalar en la pantalla de inicio, sin App Store.

## Qué incluye
- `index.html`: toda la app (calendario 2027, sellos, Aprende, modo catequista).
- `manifest.webmanifest` y los íconos: permiten instalarla como app.
- `sw.js`: hace que funcione sin conexión después de la primera visita.

## Modo catequista con cuentas (Firebase)
Cada catequista o sacerdote crea su cuenta (nombre, teléfono, correo, contraseña y código de invitación) y recibe un PIN único de 6 números.
La frase que genera los códigos de las misas está guardada en Firebase, no en esta página.

### Configurar Firebase (una sola vez)
1. Entra a https://console.firebase.google.com con tu cuenta de Google y crea un proyecto (por ejemplo, `pasaporte-misas`). Google Analytics no hace falta.
2. **Authentication** → Comenzar → Método de acceso → activa **Correo electrónico/contraseña**.
3. **Authentication** → Configuración → **Dominios autorizados** → añade `edwincharon.github.io`.
4. **Firestore Database** → Crear base de datos → modo de producción → ubicación `us-east1` (o la más cercana).
5. **Firestore** → pestaña **Reglas** → borra lo que hay, pega el contenido de `firestore.rules` y publica.
6. **Firestore** → pestaña **Datos** → crea la colección `config` con dos documentos:
   - Documento `invitacion` con el campo `codigo` (texto) = tu código de invitación.
   - Documento `secreto` con el campo `frase` (texto) = la frase secreta.
   (Los valores están en el archivo privado que te entregó Claude. No los subas a GitHub.)
7. **Configuración del proyecto** (engranaje) → Tus apps → icono `</>` (Web) → registra la app → copia el objeto `firebaseConfig` y pégalo en `firebase-config.js` en lugar de `null`.

### Ver y administrar cuentas
En Firestore → `catequistas` verás cada cuenta con su nombre, teléfono, correo, rol y PIN.
Para quitar a alguien: borra su documento ahí y su usuario en Authentication.
Para cambiar el código de invitación: edita `config/invitacion` → `codigo`.

## Publicar en GitHub Pages
1. Crea un repositorio nuevo (por ejemplo, `pasaporte-misas`) y sube estos archivos.
2. En el repositorio: Settings → Pages → Source: "Deploy from a branch", rama `main`, carpeta `/ (root)`.
3. En unos minutos tendrás la dirección `https://TU-USUARIO.github.io/pasaporte-misas/`.
4. Si usas dominio propio, añádelo en Settings → Pages → Custom domain.

## Cómo se usa
- **Niños**: abren la app, escriben sus datos en Inicio y la instalan (Compartir → "Añadir a pantalla de inicio" en iPhone; menú ⋮ → "Instalar app" en Android).
- **Al final de cada misa**: el catequista abre Catequista, entra con su PIN, elige la celebración y muestra el QR o dice el código de 5 letras. El niño escanea el QR con la cámara o escribe el código en su pasaporte.
- **Copia de seguridad**: los sellos se guardan en el teléfono. En Inicio → Copia de seguridad el niño puede copiar un código para restaurarlos en otro teléfono.

## Límites de esta versión
- Los sellos de los niños viven en cada teléfono: el catequista todavía no ve un listado de su grupo.
- La página guarda solo una huella de cada código para comprobarlo; alguien con muchos conocimientos podría intentar adivinarlos. Para una catequesis es suficiente.
- Datos de menores: pide solo nombre y grupo, con permiso de los padres, y consulta las normas de la diócesis.
