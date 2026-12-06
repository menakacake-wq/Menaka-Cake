// Only the staff page has an offline fallback. Firebase requests stay online.
const staffPage = new URL('./pos.html', self.location.href);
const offlinePage = `<!doctype html><html lang="si"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Menaka Cake POS</title>
<body style="background:#faf6f0;color:#382517;padding:24px;font:18px system-ui">
<h1>Menaka Cake POS</h1>
<p>Internet connection එක නැහැ. Connection එක ලැබුණාම නැවත උත්සාහ කරන්න.</p>
<button onclick="location.reload()">ආයෙ බලන්න</button></body></html>`;

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.mode !== 'navigate' || url.origin !== staffPage.origin ||
      url.pathname !== staffPage.pathname) return;
  event.respondWith(fetch(event.request).catch(() => new Response(offlinePage, {
    headers: { 'Content-Type': 'text/html; charset=utf-8' }
  })));
});
