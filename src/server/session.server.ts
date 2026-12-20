import { createHash, randomBytes } from "node:crypto";
import { deleteCookie, getCookie, setCookie } from "@tanstack/react-start/server";
import { getDatabase } from "../db/index.server";

const SESSION_COOKIE = process.env.NODE_ENV === "production" ? "__Host-vne-education-session" : "vne-education-session";
const SESSION_DURATION_SECONDS = 60 * 60 * 24 * 30;

export type AuthenticatedUser = {
  id: string;
  fullName: string;
  email: string;
  role: "student" | "admin" | "instructor";
  photoUrl: string | null;
  createdAt: string;
};

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession(userId: string) {
  const sql = getDatabase();
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_DURATION_SECONDS * 1000);
  await sql`INSERT INTO education_sessions (user_id, token_hash, expires_at)
    VALUES (${userId}, ${hashToken(token)}, ${expiresAt.toISOString()})`;
  setCookie(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function getCurrentSession(): Promise<AuthenticatedUser | null> {
  const token = getCookie(SESSION_COOKIE);
  if (!token) return null;
  const sql = getDatabase();
  const rows = await sql`SELECT u.id, u.full_name AS "fullName", u.email, u.role,
      u.photo_url AS "photoUrl", u.created_at AS "createdAt"
    FROM education_sessions s
    INNER JOIN education_users u ON u.id = s.user_id
    WHERE s.token_hash = ${hashToken(token)} AND s.expires_at > NOW()
    LIMIT 1`;
  if (!rows[0]) {
    deleteCookie(SESSION_COOKIE, { path: "/", secure: process.env.NODE_ENV === "production" });
    return null;
  }
  await sql`UPDATE education_sessions SET last_seen_at = NOW()
    WHERE token_hash = ${hashToken(token)}`;
  return rows[0] as AuthenticatedUser;
}

export async function revokeCurrentSession() {
  const token = getCookie(SESSION_COOKIE);
  if (token) {
    const sql = getDatabase();
    await sql`DELETE FROM education_sessions WHERE token_hash = ${hashToken(token)}`;
  }
  deleteCookie(SESSION_COOKIE, { path: "/", secure: process.env.NODE_ENV === "production" });
}

export async function requireUser() {
  const user = await getCurrentSession();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireRole(roles: AuthenticatedUser["role"][]) {
  const user = await requireUser();
  if (!roles.includes(user.role)) throw new Error("FORBIDDEN");
  return user;
}