/* MICABO — Sargento MICABO: chat de ayuda (responde desde fuentes oficiales) */
(function () {
"use strict";
const $ = (s, el) => (el || document).querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const formatoBot = t => linkify(esc(t).replace(/\*\*([^*\n]{1,120})\*\*/g, "<strong>$1</strong>"));
const linkify = t => t.replace(/(https:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:var(--gold-d);text-decoration:underline">$1</a>').replace(/\n/g, "<br>");
let abierto = false, ocupado = false, WA = "";
const historialChat = []; /* v366: contexto de conversación (últimos turnos) */
/* v346: avatar propio del Sargento MICABO (SVG en línea, sin emblemas
   oficiales ni galones): gorra verde lisa, auriculares con micrófono. */
const AVATAR = '<svg class="chat-avatar-svg" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' +
  '<circle cx="24" cy="24" r="23" fill="#f3efe3"/>' +
  '<path d="M10 44c1.5-6 7-9 14-9s12.5 3 14 9z" fill="#1f5c38"/>' +
  '<circle cx="24" cy="23" r="10.5" fill="#e8b48c"/>' +
  '<path d="M13.5 21a10.5 10.5 0 0 1 21 0z" fill="#143d26"/>' +
  '<rect x="11" y="20" width="26" height="3.4" rx="1.7" fill="#c9971f"/>' +
  '<circle cx="20" cy="25.5" r="1.6" fill="#1d2a21"/><circle cx="28" cy="25.5" r="1.6" fill="#1d2a21"/>' +
  '<path d="M20.5 29.5c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2" fill="none" stroke="#1d2a21" stroke-width="1.8" stroke-linecap="round"/>' +
  '<path d="M13 24a11 11 0 0 1 22 0" fill="none" stroke="#1d2a21" stroke-width="2.4"/>' +
  '<rect x="10.6" y="23" width="4.6" height="7" rx="2.3" fill="#1d2a21"/>' +
  '<rect x="32.8" y="23" width="4.6" height="7" rx="2.3" fill="#1d2a21"/>' +
  '<path d="M35 30c0 3.4-3 5-7 5" fill="none" stroke="#1d2a21" stroke-width="2" stroke-linecap="round"/>' +
  '<circle cx="27" cy="35" r="1.9" fill="#c9971f"/></svg>';
const CHIPS = ["¿Cómo es el examen de Cabo?", "¿Cómo apoyo al proyecto?", "¿Qué es un centinela?", "Hablar con vosotros"];

/* v430: Consulta/Dudas también tras registro para el invitado
   confirmado (ruta #/consulta y FAB Sargento). Comprobando sesión
   se espera a /api/me; sin conexión no se castiga. */
function chatInvitado() {
  if (!window.PUERTA_SUAVE) return false;
  if (window.cloudDentroVisible && window.cloudDentroVisible()) return false;
  return !!(window.cloudSesionEstado && window.cloudSesionEstado() === "invitado");
}
function chatEsperaSesion(cb) {
  if (window.cloudSesionEstado && window.cloudSesionEstado() === "comprobando" && window.cloudSesionLista) {
    window.cloudSesionLista().then(cb); return true;
  }
  return false;
}
function monta() {
  const fab = document.createElement("button");
  fab.id = "chatFab"; fab.type = "button"; fab.setAttribute("aria-label", "Abrir chat de ayuda del Sargento MICABO");
  fab.setAttribute("aria-expanded", "false"); fab.setAttribute("aria-controls", "chatWin");
  fab.innerHTML = '<span class="chat-fab-avatar">' + AVATAR + '</span><span class="chat-fab-txt">Dudas</span>';
  fab.onclick = () => { ocultaBocadillo(true);
    if (!abierto && chatEsperaSesion(() => fab.click())) return;
    if (!abierto && chatInvitado()) { location.hash = "#/puerta"; return; }
    abierto = !abierto; fab.setAttribute("aria-expanded", abierto ? "true" : "false"); if (abierto) { $("#chatWin").classList.add("on"); const i = $("#chatIn"); if (i) i.focus(); } else $("#chatWin").classList.remove("on"); };
  document.body.appendChild(fab);
  montaBocadillo();

  const win = document.createElement("div");
  win.id = "chatWin";
  win.innerHTML =
    '<div class="chat-head"><div class="chat-avatar">' + AVATAR + '</div><div class="chat-hd"><b>Sargento MICABO</b><span>respondo desde fuentes oficiales</span></div><button type="button" id="chatX" aria-label="Cerrar">✕</button></div>' +
    '<div class="chat-msgs" id="chatMsgs"></div>' +
    '<div class="chat-chips" id="chatChips"></div>' +
    '<form class="chat-in" id="chatForm"><input id="chatIn" type="text" maxlength="400" placeholder="Escribe tu duda…" autocomplete="off"><button class="chat-send" type="submit" aria-label="Enviar">➤</button></form>';
  document.body.appendChild(win);
  $("#chatX").onclick = () => minimizaChat();
  CHIPS.forEach(c => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chat-chip"; b.textContent = c;
    b.onclick = () => { $("#chatIn").value = c; $("#chatForm").dispatchEvent(new Event("submit")); };
    $("#chatChips").appendChild(b);
  });
  $("#chatForm").onsubmit = ev => {
    ev.preventDefault();
    const inp = $("#chatIn"), txt = inp.value.trim();
    if (!txt || ocupado) return;
    inp.value = "";
    burbuja("yo", txt);
    historialChat.push({ rol: "yo", texto: txt }); if (historialChat.length > 6) historialChat.shift();
    pregunta(txt);
  };
  aplicaVisibilidad();
  const nm = (window.AO && AO.stateRef && AO.stateRef().name) || "";
  const saludo = nm && nm !== "Recluta" ? "¡A sus órdenes, " + nm + "! 🎖️" : "¡A sus órdenes, soldado! 🎖️";
  const wb = burbuja("bot", "");
  teclea(wb, saludo + " Pregúntame lo que quieras: dudas del temario o de alguna pregunta de test, cómo va el examen, cómo apoyar al proyecto… o si prefieres hablar con una persona, te digo cómo.");
  fetch("/api/config").then(r => r.json()).then(d => { WA = (d && d.wa) || ""; }).catch(() => {});
}
/* v275: el botón flotante estorba mientras se responde un test (tapa la opción D
   en el móvil). Se esconde en el test y en los resultados, y se cierra el chat si
   estaba abierto al entrar. Se vuelve a mostrar al salir. */
/* v346: bocadillo ocasional «¿Te puedo ayudar en algo?» (petición de Juan).
   Máximo una vez cada 3 días; si se cierra con la ✕, 7 días de silencio.
   Nunca durante un test/examen en curso ni con el chat abierto. */
const BOCA_KEY = "micabo_dudas_bocadillo";
let bocaTimer = null, bocaAutoTimer = null;
function montaBocadillo() {
  const b = document.createElement("div");
  b.id = "chatBubble"; b.setAttribute("role", "status");
  b.innerHTML = '<button type="button" class="chat-bubble-main" id="chatBubbleMain"><b>¿Te puedo ayudar en algo?</b>' +
    '<span>Pregúntame y te respondo desde fuentes oficiales.</span></button>' +
    '<button type="button" class="chat-bubble-x" id="chatBubbleX" aria-label="Cerrar aviso">✕</button>';
  document.body.appendChild(b);
  $("#chatBubbleMain").onclick = () => { ocultaBocadillo(true); const f = $("#chatFab"); if (f && !abierto) f.click(); };
  $("#chatBubbleX").onclick = () => ocultaBocadillo(true, 7);
  programaBocadillo();
}
function programaBocadillo() {
  clearTimeout(bocaTimer);
  let ultimo = 0;
  try { ultimo = +localStorage.getItem(BOCA_KEY) || 0; } catch (e) {}
  if (Date.now() - ultimo < 3 * 24 * 3600 * 1000) return;
  bocaTimer = setTimeout(muestraBocadillo, 6000);
}
function muestraBocadillo() {
  const b = document.getElementById("chatBubble");
  if (!b || abierto || chatInvitado() || OCULTO_EN.test(location.hash || "")) { programaBocadillo(); return; }
  b.classList.add("on");
  try { localStorage.setItem(BOCA_KEY, String(Date.now())); } catch (e) {}
  clearTimeout(bocaAutoTimer);
  bocaAutoTimer = setTimeout(() => ocultaBocadillo(false), 14000);
}
function ocultaBocadillo(recordar, dias) {
  const b = document.getElementById("chatBubble");
  if (b) b.classList.remove("on");
  clearTimeout(bocaAutoTimer);
  if (recordar) {
    const espera = (dias || 3) * 24 * 3600 * 1000;
    try { localStorage.setItem(BOCA_KEY, String(Date.now() - 3 * 24 * 3600 * 1000 + espera)); } catch (e) {}
  }
}
const OCULTO_EN = /^#\/(test|results)\b/;
function aplicaVisibilidad() {
  const fab = document.getElementById("chatFab");
  if (!fab) return;
  const ocultar = OCULTO_EN.test(location.hash || "");
  fab.classList.toggle("chat-oculto", ocultar);
  fab.setAttribute("aria-hidden", ocultar ? "true" : "false");
  if (ocultar) ocultaBocadillo(false);
  if (ocultar && abierto) { abierto = false; fab.setAttribute("aria-expanded", "false"); const w = document.getElementById("chatWin"); if (w) w.classList.remove("on"); }
}
/* v368: minimizar (no borrar) el chat: la conversación y el curso se conservan
   en el DOM/estado y el botón Dudas queda para volver cuando quieras. */
function minimizaChat() {
  abierto = false;
  const w = document.getElementById("chatWin"); if (w) w.classList.remove("on");
  const f = document.getElementById("chatFab"); if (f) f.setAttribute("aria-expanded", "false");
  aplicaVisibilidad();
}
window.__chatAplicaVisibilidad = aplicaVisibilidad;

/* v283: abrir el chat desde cualquier pantalla, con la pregunta ya puesta (o enviada).
   Lo usa el botón «Preguntar una duda» de la convocatoria. */
window.abrirChat = function (texto) {
  const w = document.getElementById("chatWin");
  if (!w) return;
  if (chatEsperaSesion(() => window.abrirChat(texto))) return;
  if (chatInvitado()) { location.hash = "#/puerta"; return; }
  ocultaBocadillo(true);
  abierto = true;
  w.classList.add("on");
  const f = document.getElementById("chatFab"); if (f) f.setAttribute("aria-expanded", "true");
  const inp = document.getElementById("chatIn");
  if (texto && inp) {
    inp.value = texto;
    const f = document.getElementById("chatForm");
    if (f) f.dispatchEvent(new Event("submit"));
  } else if (inp) setTimeout(() => inp.focus(), 60);
};
window.addEventListener("hashchange", aplicaVisibilidad);

function burbuja(quien, html) {
  const m = document.createElement("div");
  m.className = "chat-msg " + (quien === "yo" ? "chat-yo" : "chat-bot");
  m.innerHTML = quien === "yo" ? esc(html) : formatoBot(html);
  const ms = $("#chatMsgs"); if (!ms) return;
  ms.appendChild(m); ms.scrollTop = ms.scrollHeight;
  return m;
}
/* v189: el Sargento EJECUTA — el server devuelve command y aquí se obra */
function ejecuta(c) {
  try {
    if (c.type === "nav" && c.to) { if (location.hash === c.to && window.AO && AO.render) AO.render(); else location.hash = c.to; return; }
    const st = (window.AO && AO.stateRef && AO.stateRef()) || { course: "cabo" };
    const curso = ["cabo", "cabo1", "perm"].includes(st.course) ? st.course : "cabo";
    const CC = (typeof COURSES !== "undefined" && COURSES[curso] && COURSES[curso].exam) ? COURSES[curso].exam : { questions: 50, minutes: 70 };
    if (c.type === "test") {
      if (c.topic) startTest({ course: curso, filter: "tema", topic: c.topic, n: 999, mode: "study", label: "Test · " + c.topic });
      else startTest({ course: curso, filter: "all", n: 10, mode: "study", label: "Test rápido (chat)" });
      return;
    }
    if (c.type === "simulacro") { startTest({ course: curso, filter: "all", n: CC.questions || 50, mode: "exam", minutes: CC.minutes || 70, label: "Simulacro oficial", simulacro: true }); return; }
    if (c.type === "examen25") { startTest({ course: curso, filter: "all", n: 25, mode: "exam", minutes: 30, label: "Modo examen (chat)" }); return; }
  } catch (e) {}
}
/* v192: escritura progresiva (tipo chatbot real) + botones de acción «pincha aquí» */
function teclea(el, txt, fin) {
  const ms = $("#chatMsgs");
  const span = document.createElement("span");
  el.textContent = ""; el.appendChild(span);
  const paso = Math.max(2, Math.ceil(txt.length / 140)); /* ~2,2 s máximo siempre */
  let i = 0;
  (function tira() {
    i = Math.min(txt.length, i + paso);
    span.textContent = txt.slice(0, i);
    if (ms) ms.scrollTop = ms.scrollHeight;
    if (i < txt.length) setTimeout(tira, 16);
    else { el.innerHTML = formatoBot(txt); if (fin) fin(); if (ms) ms.scrollTop = ms.scrollHeight; }
  })();
}
function añadeAcciones(accs) {
  const ms = $("#chatMsgs"); if (!ms) return;
  const box = document.createElement("div"); box.className = "chat-acc";
  accs.slice(0, 4).forEach(a => {
    const b = document.createElement("button"); b.type = "button"; b.className = "chat-chip";
    b.textContent = a.l || "Ir";
    b.onclick = () => { if (window.AO) { minimizaChat(); ejecuta(a.c); } else burbuja("bot", "Dale a «Abrir la app» y pídemelo dentro: te lo ejecuto al momento. 🫡"); };
    box.appendChild(b);
  });
  ms.appendChild(box); ms.scrollTop = ms.scrollHeight;
}
function pregunta(txt) {
  ocupado = true;
  const esp = burbuja("bot", "…");
  esp.classList.add("chat-espera");
  fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ msg: txt, historial: historialChat.slice(0, -1), curso: (window.AO && AO.stateRef && AO.stateRef().course) || "" }) })
    .then(r => r.json().then(d => { if (!r.ok) throw new Error(d.error || "HTTP " + r.status); return d; }))
    .then(d => {
      esp.remove();
      const mb = burbuja("bot", "");
      historialChat.push({ rol: "bot", texto: String(d.text || "").slice(0, 300) }); if (historialChat.length > 6) historialChat.shift();
      teclea(mb, d.text || "…", () => {
        if (d.command) { if (window.AO) setTimeout(() => { minimizaChat(); ejecuta(d.command); }, 350); else burbuja("bot", "Para que pueda ejecutártelo, dale a «Abrir la app» y pídemelo dentro. 🫡"); }
        if (d.acciones && d.acciones.length) añadeAcciones(d.acciones);
        (d.fuentes || []).slice(0, 3).forEach(f => {
          const b = document.createElement("div"); b.className = "chat-fuente";
          b.textContent = "📎 " + (f.id || "") + (f.t ? " · " + f.t : "");
          $("#chatMsgs").appendChild(b);
        });
        const ms = $("#chatMsgs"); if (ms) ms.scrollTop = ms.scrollHeight;
      });
    })
    .catch(e => { esp.remove(); burbuja("bot", "Se me ha ido la conexión con el cuartel (" + e.message + "). Inténtalo otra vez en un momento. 📡"); })
    .finally(() => { ocupado = false; });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", monta); else monta();
})();
