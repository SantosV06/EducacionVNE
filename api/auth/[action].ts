import { neon } from '@neondatabase/serverless';

export const config = {
  runtime: 'edge',
};

async function ensureTables(sql: any) {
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
  await sql`CREATE TABLE IF NOT EXISTS education_password_resets (
    id SERIAL PRIMARY KEY,
    email TEXT NOT NULL,
    token TEXT UNIQUE NOT NULL,
    expires_at TIMESTAMPTZ NOT NULL,
    used BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW()
  )`;
}

async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateToken(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function sendResetEmail(email: string, token: string) {
  const apiKey = process.env.BREVO_API_KEY;
  const senderEmail = process.env.BREVO_SENDER_EMAIL || 'info@foundationvne.com';
  const senderName = process.env.BREVO_SENDER_NAME || 'Fundación Venezuela Nueva Esperanza';
  if (!apiKey) throw new Error('BREVO_API_KEY missing');

  const resetUrl = `https://educacionvne.vercel.app/?reset=${token}`;

  const body = {
    sender: { email: senderEmail, name: senderName },
    to: [{ email }],
    subject: 'Recuperación de contraseña - VNE Educación',
    htmlContent: `
      <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto;">
        <h2 style="color: #163b31;">Recuperar contraseña</h2>
        <p>Hola,</p>
        <p>Has solicitado restablecer tu contraseña en VNE Educación.</p>
        <p>Haz clic en el siguiente enlace (válido por 1 hora):</p>
        <p><a href="${resetUrl}" style="background:#163b31;color:#fff;padding:12px 20px;text-decoration:none;border-radius:6px;display:inline-block;">Restablecer contraseña</a></p>
        <p>O copia este enlace:<br/><small>${resetUrl}</small></p>
        <p>Si no solicitaste este cambio, ignora este correo.</p>
        <hr/>
        <small>Fundación Venezuela Nueva Esperanza</small>
      </div>
    `
  };

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`Brevo error: ${err}`);
  }
}

export default async function handler(request: Request) {
  try {
  const sql = neon(process.env.DATABASE_URL!);
  await ensureTables(sql);
  const url = new URL(request.url);
  const action = url.pathname.split('/').pop();

  if (request.method === 'POST' && action === 'register') {
    const { email, password } = await request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: 'Email y contraseña requeridos' }), { status: 400 });
    const hash = await hashPassword(password);
    try {
      await sql`INSERT INTO education_users (email, password_hash) VALUES (${email}, ${hash}) ON CONFLICT (email) DO NOTHING`;
      return new Response(JSON.stringify({ success: true, message: 'Usuario registrado' }), { status: 200 });
    } catch (e: any) {
      const msg = e?.message || String(e);
      return new Response(JSON.stringify({ error: 'Error al registrar: ' + msg }), { status: 500 });
    }
  }

  if (request.method === 'POST' && action === 'login') {
    const { email, password } = await request.json();
    if (!email || !password) return new Response(JSON.stringify({ error: 'Email y contraseña requeridos' }), { status: 400 });
    const hash = await hashPassword(password);
    const users = await sql`SELECT id, email FROM education_users WHERE email = ${email} AND password_hash = ${hash}`;
    if (users.length === 0) return new Response(JSON.stringify({ error: 'Credenciales incorrectas' }), { status: 401 });
    const token = btoa(email);
    return new Response(JSON.stringify({ success: true, token, email }), { status: 200 });
  }

  if (request.method === 'POST' && action === 'forgot') {
    const { email } = await request.json();
    if (!email) return new Response(JSON.stringify({ error: 'Email requerido' }), { status: 400 });
    const users = await sql`SELECT email FROM education_users WHERE email = ${email}`;
    if (users.length === 0) {
      // Don't reveal if email exists
      return new Response(JSON.stringify({ success: true, message: 'Si el correo existe, recibirás un enlace' }), { status: 200 });
    }
    const token = generateToken();
    const expires = new Date(Date.now() + 60 * 60 * 1000).toISOString(); // 1 hour
    await sql`INSERT INTO education_password_resets (email, token, expires_at) VALUES (${email}, ${token}, ${expires})`;
    try {
      await sendResetEmail(email, token);
      return new Response(JSON.stringify({ success: true, message: 'Enlace de recuperación enviado' }), { status: 200 });
    } catch (e: any) {
      return new Response(JSON.stringify({ error: 'No se pudo enviar el correo: ' + e.message }), { status: 500 });
    }
  }

  if (request.method === 'POST' && action === 'reset') {
    const { token, password } = await request.json();
    if (!token || !password) return new Response(JSON.stringify({ error: 'Token y contraseña requeridos' }), { status: 400 });
    const resets = await sql`SELECT email, expires_at, used FROM education_password_resets WHERE token = ${token}`;
    if (resets.length === 0 || resets[0].used || new Date(resets[0].expires_at) < new Date()) {
      return new Response(JSON.stringify({ error: 'Token inválido o expirado' }), { status: 400 });
    }
    const email = resets[0].email;
    const hash = await hashPassword(password);
    await sql`UPDATE education_users SET password_hash = ${hash} WHERE email = ${email}`;
    await sql`UPDATE education_password_resets SET used = TRUE WHERE token = ${token}`;
    return new Response(JSON.stringify({ success: true, message: 'Contraseña actualizada' }), { status: 200 });
  }

  return new Response('Not found', { status: 404 });
  } catch (e: any) {
    const msg = e?.message || String(e);
    return new Response(JSON.stringify({ error: 'Error interno: ' + msg }), { status: 500 });
  }
}
