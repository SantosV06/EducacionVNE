import { neon } from '@neondatabase/serverless';

export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  const sql = neon(process.env.DATABASE_URL!);
  const url = new URL(request.url);
  const auth = request.headers.get('Authorization') || '';
  const email = auth.startsWith('Bearer ') ? atob(auth.slice(7)) : null;

  if (!email) return new Response(JSON.stringify({ error: 'No autorizado' }), { status: 401 });

  if (request.method === 'POST') {
    const { completed } = await request.json();
    await sql`INSERT INTO education_progress (user_id, completed_lessons) VALUES (${email}, ${JSON.stringify(completed)}) ON CONFLICT (user_id) DO UPDATE SET completed_lessons = EXCLUDED.completed_lessons`;
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }
  if (request.method === 'GET') {
    const result = await sql`SELECT completed_lessons FROM education_progress WHERE user_id = ${email}`;
    return new Response(JSON.stringify(result[0] || { completed_lessons: [] }), { status: 200 });
  }
  return new Response('Method not allowed', { status: 405 });
}
