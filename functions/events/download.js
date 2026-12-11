export async function onRequest({ request, env }) {
  const url = new URL(request.url);
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }
  if (request.headers.get('Origin') !== url.origin || url.hostname !== 'clickelot.com') {
    return new Response(null, { status: 403 });
  }

  const button = url.searchParams.get('button');
  const source = url.searchParams.get('source');
  if (!['store', 'portable'].includes(button) || !/^[a-z][a-z0-9-]{0,23}$/.test(source || '')) {
    return new Response(null, { status: 400 });
  }

  await env.DOWNLOADS.prepare(`
    INSERT INTO clicks (day, source, button, total)
    VALUES (date('now'), ?, ?, 1)
    ON CONFLICT (day, source, button) DO UPDATE SET total = total + 1
  `).bind(source, button).run();
  return new Response(null, { status: 204 });
}
