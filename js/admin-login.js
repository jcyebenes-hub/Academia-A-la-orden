/* login del panel interno (antes inline en server.js; lote 5 CSP) */
document.getElementById('f').addEventListener('submit', async ev => {
  ev.preventDefault();
  const r = await fetch('/api/admin/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: document.getElementById('t').value }) });
  if (r.ok) location.replace('/revisar.html');
  else document.getElementById('e').textContent = 'Token no válido o demasiados intentos.';
});
