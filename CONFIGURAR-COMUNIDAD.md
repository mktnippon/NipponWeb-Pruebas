# Comunidad NIPPON — configuración inicial (opción gratuita)

La interfaz y la API están incluidas. Para activar inicio de sesión y persistencia en producción hay que conectar los recursos gratuitos de Cloudflare y registrar el Client ID de Google. No se incluyen credenciales privadas ni se deben guardar dentro del ZIP.

## Servicios y costos

- Cloudflare Pages: usar el plan Free.
- Cloudflare Workers/Pages Functions: dentro de los límites del plan Free.
- Cloudflare D1: dentro de la cuota gratuita.
- Google Identity Services: inicio de sesión con Google sin costo por autenticación.
- No se requiere R2 para esta primera versión porque todavía no habilitamos adjuntos.

Los planes y límites gratuitos pueden cambiar; revisar el panel de Cloudflare antes de publicar. Si el uso supera las cuotas gratuitas, Cloudflare puede requerir un cambio de plan.

## 1. Crear la base D1

En Cloudflare Dashboard → Workers & Pages → D1 SQL Database → Create database:

- Nombre: `nippon-community`
- Abrir la base y ejecutar el contenido de `cloudflare/schema.sql` en la pestaña Console.
- Copiar el Database ID.

## 2. Conectar D1 al proyecto Pages

En la configuración del proyecto Cloudflare Pages → Settings → Functions → D1 database bindings:

- Variable name / Binding: `DB`
- Seleccionar la base `nippon-community`.

Si se despliega con Wrangler, completar `database_id` en `wrangler.toml.example` y guardar el archivo como `wrangler.toml` en la raíz del proyecto.

## 3. Configurar Google Login

En Google Cloud Console:

1. Crear o seleccionar un proyecto.
2. Configurar Google Auth Platform / pantalla de consentimiento (External si los usuarios son clientes públicos).
3. Crear un OAuth Client ID de tipo **Web application**.
4. En Authorized JavaScript origins agregar el dominio exacto del sitio, por ejemplo `https://www.tudominio.com` y también el dominio Pages si se usa para pruebas.
5. Copiar el Client ID público.
6. Reemplazar `REEMPLAZAR_CLIENT_ID.apps.googleusercontent.com` en `js/community-config.js` y en la variable de entorno `GOOGLE_CLIENT_ID` de Cloudflare.

No se necesita Client Secret para el flujo Google Identity Services usado aquí. No publicar ni solicitar scopes adicionales: el inicio de sesión utiliza los datos básicos del perfil.

## 4. Crear el secreto de sesión

En Cloudflare Pages → Settings → Variables and Secrets → Add:

- Nombre: `SESSION_SECRET`
- Tipo: Secret
- Valor: una cadena aleatoria larga y privada (mínimo 32 bytes).

No colocar este valor en archivos públicos ni en Git.

## 5. Publicar

Desplegar la carpeta `Nippon` como raíz del proyecto Pages. La carpeta `functions/api/` contiene la API que Pages Functions publica bajo `/api/*`. Confirmar que el proyecto tenga el binding D1 `DB`, y las variables `GOOGLE_CLIENT_ID` y `SESSION_SECRET` configuradas tanto en producción como en Preview si se van a probar previews.

## Funciones incluidas

- Lectura pública de publicaciones.
- Inicio y cierre de sesión Google, sesión firmada en cookie HttpOnly/Secure/SameSite.
- Creación de preguntas, conversaciones y reseñas (1 a 5 estrellas) para usuarios autenticados.
- Comentarios y respuestas asociados a la cuenta.
- Filtros por tipo y división.
- Perfiles básicos en D1; el correo no se muestra en el feed.

## Pendientes antes de abrir al público

- Reemplazar el Client ID de Google y configurar D1 + SESSION_SECRET.
- Probar el flujo OAuth en el dominio real y revisar los límites de uso.
- Añadir herramientas administrativas de moderación, reportes y bloqueo desde un panel privado antes de promover la comunidad ampliamente.
- Añadir límites anti-spam/rate limiting y política de privacidad/condiciones de participación.

La primera versión no almacena contraseñas de Google ni expone el correo en las publicaciones. Los usuarios pueden leer sin iniciar sesión; publicar, comentar y reseñar requiere sesión Google.
