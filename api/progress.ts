import { neon } from '@neondatabase/serverless';

export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  const sql = neon(process.env.DATABASE_URL!);
  if (request.method === 'POST') {
    const { userId, completed } = await request.json();
    // Simple upsert example - in real, use proper schema
    await sql`INSERT INTO education_progress (user_id, completed_lessons) VALUES (${userId}, ${JSON.stringify(completed)}) ON CONFLICT (user_id) DO UPDATE SET completed_lessons = EXCLUDED.completed_lessons`;
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }
  if (request.method === 'GET') {
    const url = new URL(request.url);
    const userId = url.searchParams.get('userId');
    const result = await sql`SELECT completed_lessons FROM education_progress WHERE user_id = ${userId}`;
    return new Response(JSON.stringify(result[0] || { completed_lessons: [] }), { status: 200 });
  }
  return new Response('Method not allowed', { status: 405 });
}
