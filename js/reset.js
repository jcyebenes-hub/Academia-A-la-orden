/* reset de contraseña (antes inline; lote 5 CSP) */

const token = new URLSearchParams(location.search).get("t") || "";
document.getElementById("f").addEventListener("submit", e => {
  e.preventDefault();
  const err = document.getElementById("err");
  if (document.getElementById("p1").value !== document.getElementById("p2").value) {
    err.textContent = "Las contraseñas no coinciden"; err.style.display = "block"; return;
  }
  fetch("/api/reset-confirm", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ token: token, password: document.getElementById("p1").value }) })
    .then(r => r.json()).then(d => {
      if (d.ok) { document.getElementById("ok").style.display = "block"; document.getElementById("f").style.display = "none"; }
      else { err.textContent = d.error || "Enlace no válido"; err.style.display = "block"; }
    });
});

