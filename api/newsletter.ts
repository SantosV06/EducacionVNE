export const config = {
  runtime: 'edge',
};

export default async function handler(request: Request) {
  if (request.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 });
  }
  const { email } = await request.json();
  const brevoKey = process.env.BREVO_API_KEY;
  if (!brevoKey || !email) {
    return new Response(JSON.stringify({ error: 'Missing key or email' }), { status: 400 });
  }
  const response = await fetch('https://api.brevo.com/v3/contacts', {
    method: 'POST',
    headers: {
      'api-key': brevoKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email,
      listIds: [2], // Assume a list ID; adjust as needed
      updateEnabled: true,
    }),
  });
  if (response.ok) {
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }
  return new Response(JSON.stringify({ error: 'Brevo error' }), { status: 500 });
}
