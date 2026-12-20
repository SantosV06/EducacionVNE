import { createHash } from "node:crypto";
import { getDatabase } from "../db/index.server";

export async function enforceAuthRateLimit(key: string, maximum: number, windowSeconds: number) {
  const sql = getDatabase();
  const keyHash = createHash("sha256").update(key).digest("hex");
  const rows = await sql`
    INSERT INTO education_auth_rate_limits (key_hash, window_started_at, attempts)
    VALUES (${keyHash}, NOW(), 1)
    ON CONFLICT (key_hash) DO UPDATE SET
      attempts = CASE
        WHEN education_auth_rate_limits.window_started_at <= NOW() - (${windowSeconds} * INTERVAL '1 second') THEN 1
        ELSE education_auth_rate_limits.attempts + 1
      END,
      window_started_at = CASE
        WHEN education_auth_rate_limits.window_started_at <= NOW() - (${windowSeconds} * INTERVAL '1 second') THEN NOW()
        ELSE education_auth_rate_limits.window_started_at
      END
    RETURNING attempts
  `;
  if (Number(rows[0]?.attempts ?? maximum + 1) > maximum) {
    throw new Error("RATE_LIMITED");
  }
}