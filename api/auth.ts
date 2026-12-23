import { neon } from '@neondatabase/serverless';

export const config = {
  runtime: 'edge',
};

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export default async function handler(request: Request) {
  const sql = neon(process.env.DATABASE_URL!);
  const url = new URL(request.url);
  const action = url.pathname.split('/').pop();

  if (request.method === 'POST' && action === 'register') {
    const { email, password } = await request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: 'Email y contraseña requeridos' }), { status: 400 });
    const hash = await hashPassword(password);
    try {
      await sql`INSERT INTO education_users (email, password_hash) VALUES (${email}, ${hash}) ON CONFLICT (email) DO NOTHING`;
      return new Response(JSON.stringify({ success: true, message: 'Usuario registrado' }), { status: 200 });
    } catch (e) {
      return new Response(JSON.stringify({ error: 'Error al registrar' }), { status: 500 });
    }
  }

  if (request.method === 'POST' && action === 'login') {
    const { email, password } = await request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: 'Email y contraseña requeridos' }), { status: 400 });
    const hash = await hashPassword(password);
    const users = await sql`SELECT id, email FROM education_users WHERE email = ${email} AND password_hash = ${hash}`;
    if (users.length === 0) return new Response(JSON.stringify({ error: 'Credenciales incorrectas' }), { status: 401 });
    // Simple session token: base64 of email for demo (in production use JWT)
    const token = btoa(email);
    return new Response(JSON.stringify({ success: true, token, email }), { status: 200 });
  }

  return new Response('Not found', { status: 404 });
}
