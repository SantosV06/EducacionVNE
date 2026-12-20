import { randomBytes, createHash } from "node:crypto";
import { hash, verify } from "@node-rs/argon2";
import { createServerFn } from "@tanstack/react-start";
import { getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { getDatabase } from "../db/index.server";
import { createSession, getCurrentSession, requireUser, revokeCurrentSession } from "./session.server";
import { enforceAuthRateLimit } from "./rate-limit.server";

const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128),
});
const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(128),
});
const resetRequestSchema = z.object({ email: z.string().trim().email().max(254) });
const resetPasswordSchema = z.object({
  token: z.string().min(32).max(128),
  password: z.string().min(12).max(128),
});
const tokenHash = (token: string) => createHash("sha256").update(token).digest("hex");

async function sendPasswordResetEmail(email: string, token: string) {
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.AUTH_EMAIL_FROM;
  const appUrl = process.env.APP_URL;
  if (!apiKey || !sender || !appUrl) {
    throw new Error("La recuperación requiere BREVO_API_KEY, AUTH_EMAIL_FROM y APP_URL.");
  }
  const resetUrl = new URL("/restablecer-contrasena", appUrl);
  resetUrl.searchParams.set("token", token);
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { accept: "application/json", "api-key": apiKey, "content-type": "application/json" },
    body: JSON.stringify({
      sender: { email: sender, name: "VNE Educación" },
      to: [{ email }],
      subject: "Recuperación de contraseña · VNE Educación",
      htmlContent: `<p>Recibimos una solicitud para restablecer tu contraseña.</p><p><a href="${resetUrl.toString()}">Crear una contraseña nueva</a></p><p>El enlace vence en 30 minutos. Si no solicitaste este cambio, ignora este mensaje.</p>`,
    }),
  });
  if (!response.ok) throw new Error("No fue posible enviar el correo de recuperación.");
}

export const registerStudent = createServerFn({ method: "POST" })
  .validator(registerSchema)
  .handler(async ({ data }) => {
    const sql = getDatabase();
    const email = data.email.toLowerCase();
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    await enforceAuthRateLimit("register:" + ip, 5, 3600);
    const existing = await sql`SELECT id FROM education_users WHERE email = ${email} LIMIT 1`;
    if (existing.length) throw new Error("EMAIL_ALREADY_REGISTERED");
    const passwordHash = await hash(data.password);
    const inserted = await sql`
      INSERT INTO education_users (full_name, email, password_hash, role)
      VALUES (${data.fullName}, ${email}, ${passwordHash}, 'student')
      RETURNING id
    `;
    await createSession(String(inserted[0].id));
    return { success: true };
  });

export const loginStudent = createServerFn({ method: "POST" })
  .validator(loginSchema)
  .handler(async ({ data }) => {
    const sql = getDatabase();
    const email = data.email.toLowerCase();
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    await enforceAuthRateLimit("login:" + ip + ":" + email, 8, 900);
    const rows = await sql`SELECT id, password_hash FROM education_users WHERE email = ${email} LIMIT 1`;
    if (!rows[0] || !(await verify(String(rows[0].password_hash), data.password))) {
      throw new Error("INVALID_CREDENTIALS");
    }
    await createSession(String(rows[0].id));
    return { success: true };
  });

export const getSessionUser = createServerFn({ method: "GET" }).handler(async () => getCurrentSession());

export const logoutStudent = createServerFn({ method: "POST" }).handler(async () => {
  await revokeCurrentSession();
  return { success: true };
});

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator(resetRequestSchema)
  .handler(async ({ data }) => {
    const sql = getDatabase();
    const email = data.email.toLowerCase();
    const ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
    await enforceAuthRateLimit("reset:" + ip + ":" + email, 3, 3600);
    const rows = await sql`SELECT id FROM education_users WHERE email = ${email} LIMIT 1`;
    if (rows[0]) {
      const token = randomBytes(32).toString("base64url");
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000);
      await sql`
        INSERT INTO education_password_resets (user_id, token_hash, expires_at)
        VALUES (${String(rows[0].id)}, ${tokenHash(token)}, ${expiresAt.toISOString()})
      `;
      try {
        await sendPasswordResetEmail(email, token);
      } catch {
        // Keep the public response identical to avoid exposing account existence.
        console.error("Password recovery email delivery failed.");
      }
    }
    // Identical public result whether or not the account exists.
    return { success: true };
  });

export const resetStudentPassword = createServerFn({ method: "POST" })
  .validator(resetPasswordSchema)
  .handler(async ({ data }) => {
    const sql = getDatabase();
    const rows = await sql`
      SELECT id, user_id FROM education_password_resets
      WHERE token_hash = ${tokenHash(data.token)}
        AND used_at IS NULL AND expires_at > NOW()
      LIMIT 1
    `;
    if (!rows[0]) throw new Error("INVALID_OR_EXPIRED_RESET_TOKEN");
    const passwordHash = await hash(data.password);
    await sql.transaction([
      sql`UPDATE education_users SET password_hash = ${passwordHash}, updated_at = NOW()
        WHERE id = ${String(rows[0].user_id)}`,
      sql`UPDATE education_password_resets SET used_at = NOW()
        WHERE user_id = ${String(rows[0].user_id)} AND used_at IS NULL`,
      sql`DELETE FROM education_sessions WHERE user_id = ${String(rows[0].user_id)}`,
    ]);
    return { success: true };
  });

const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  photoUrl: z.string().url().refine((value) => new URL(value).protocol === "https:").nullable().optional(),
});

export const updateStudentProfile = createServerFn({ method: "POST" })
  .validator(profileSchema)
  .handler(async ({ data }) => {
    const user = await requireUser();
    const sql = getDatabase();
    const rows = await sql`
      UPDATE education_users
      SET full_name = ${data.fullName},
          photo_url = ${data.photoUrl ?? null},
          updated_at = NOW()
      WHERE id = ${user.id}
      RETURNING id, full_name AS "fullName", email, role,
        photo_url AS "photoUrl", created_at AS "createdAt"
    `;
    return rows[0];
  });
