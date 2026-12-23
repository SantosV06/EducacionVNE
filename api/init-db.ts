import { neon } from '@neondatabase/serverless';

export const config = { runtime: 'edge' };

export default async function handler() {
  const sql = neon(process.env.DATABASE_URL!);
  await sql`CREATE TABLE IF NOT EXISTS education_users (
    id SERIAL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;
  await sql`CREATE TABLE IF NOT EXISTS education_progress (
    user_id TEXT PRIMARY KEY,
    completed_lessons JSONB DEFAULT '[]',
    updated_at TIMESTAMPTZ DEFAULT NOW()
  )`;
  return new Response(JSON.stringify({ success: true, message: 'Tables ready' }), { status: 200 });
}
