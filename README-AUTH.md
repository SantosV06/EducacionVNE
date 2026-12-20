# EducaciónVNE · Autenticación

## Requisitos
- Node.js 22.12 o superior.
- Base de datos Neon exclusiva para EducaciónVNE.
- Variables de entorno de .env.example.
- Remitente verificado y API key de Brevo para recuperación de contraseña.

## Preparar Neon
1. Crear o seleccionar la base de datos de EducaciónVNE.
2. Abrir el SQL Editor de Neon.
3. Ejecutar íntegramente src/db/schema.sql.
4. Configurar DATABASE_URL en desarrollo y producción.

## Seguridad
- Contraseñas con Argon2id.
- Tokens de sesión aleatorios de 256 bits; solo se almacena su SHA-256.
- Cookie HttpOnly, SameSite=Lax, Secure en producción y vigencia de 30 días.
- Roles student, admin e instructor.
- Tokens de recuperación almacenados como hash y con vencimiento de 30 minutos.

Configurar APP_URL, BREVO_API_KEY y AUTH_EMAIL_FROM para habilitar recuperación mediante Brevo. No activar autenticación en producción hasta ejecutar el SQL y configurar las variables. Toda lectura o escritura privada futura debe validar sesión y permisos dentro del handler del servidor.