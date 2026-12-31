/* MICABO · LA TORRE DE LA GUARDIA (v404, idea de Juan 30-dic)
   Subida sin fin: cada acierto un piso, 3 vidas, jefe cada 10 pisos y
   zonas que cambian de forma cada 10: cuartel → fortaleza → castillo →
   nubes → espacio. Dificultad real del banco (q.d) + tus fallos arriba.
   Solo preguntas de tu curso. Ranking semanal por curso en el servidor. */
(function () {
  const AOg = () => window.AO || {};
  const st = () => { const A = AOg(); return A.stateRef ? A.stateRef() : null; };
  const view = () => { const A = AOg(); return A.view ? A.view() : document.querySelector("#view"); };
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const esc = t => String(t == null ? "" : t).replace(/[&<>\"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '\"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const ZONAS = [
    { hasta: 10, n: "El cuartel", ico: "🌳", jefe: "Sdo. «Novato» Ruiz", dif: ["F"], tiempo: 0,
      cielo: "linear-gradient(180deg,#7fb6d9,#cfe8d8)", est: "background:repeating-linear-gradient(180deg,#b09a76 0 24px,#9a8563 24px 28px);border-left:6px solid #776850;border-right:6px solid #776850;border-radius:6px 6px 0 0",
      deco: [["🌳", "6%", "6px"], ["🚩", "calc(50% - 12px)", "252px"], ["🪟", "calc(50% - 52px)", "80px"], ["🪟", "calc(50% + 28px)", "150px"]] },
    { hasta: 20, n: "La fortaleza", ico: "🏰", jefe: "Cbo 1º «Zorro» Martín", dif: ["F","M"], tiempo: 0,
      cielo: "linear-gradient(180deg,#5a6b8a,#9aa5b5)", est: "background:repeating-linear-gradient(180deg,#6e6e78 0 20px,#585862 20px 25px);border-left:10px solid #44444e;border-right:10px solid #44444e;clip-path:polygon(0 8%,12% 8%,12% 0,30% 0,30% 8%,70% 8%,70% 0,88% 0,88% 8%,100% 8%,100% 100%,0 100%)",
      deco: [["🔥", "calc(50% - 64px)", "110px"], ["🔥", "calc(50% + 40px)", "110px"], ["🦇", "80%", "236px"], ["🏰", "4%", "210px"]] },
    { hasta: 30, n: "El castillo", ico: "🌙", jefe: "Sge. «Lobo» Ortiz", dif: ["M"], tiempo: 45,
      cielo: "linear-gradient(180deg,#3b2a5a,#7a4a7c)", est: "background:repeating-linear-gradient(180deg,#5a4a72 0 22px,#483a5e 22px 27px);border-left:8px solid #352a47;border-right:8px solid #352a47;border-radius:70px 70px 0 0",
      deco: [["🌙", "82%", "232px"], ["🕯️", "calc(50% - 56px)", "90px"], ["🕯️", "calc(50% + 34px)", "160px"], ["🦉", "8%", "216px"]] },
    { hasta: 40, n: "Las nubes", ico: "☁️", jefe: "Stgo. «Cobra» Vargas", dif: ["M","D"], tiempo: 35,
      cielo: "linear-gradient(180deg,#8ec9e8,#ffffff)", est: "background:linear-gradient(180deg,#ffffff,#dceefb);border-radius:60px 60px 0 0;box-shadow:0 0 40px #fff inset",
      deco: [["☁️", "4%", "60px"], ["☁️", "74%", "110px"], ["☁️", "8%", "180px"], ["🕊️", "78%", "226px"], ["🌈", "4%", "240px"]] },
    { hasta: 1e9, n: "El espacio", ico: "🪐", jefe: "La Máquina «Oráculo»", dif: ["D"], tiempo: 28,
      cielo: "linear-gradient(180deg,#050510,#1b2a4a)", est: "background:repeating-linear-gradient(180deg,#2a3a5e 0 18px,#1e2c47 18px 23px);border-left:4px solid #c9971f;border-right:4px solid #c9971f;border-radius:40px 40px 0 0",
      deco: [["⭐", "8%", "236px"], ["🪐", "76%", "206px"], ["✨", "12%", "150px"], ["🚀", "80%", "90px"], ["🌟", "calc(50% - 10px)", "256px"]] }
  ];
  const zonaDe = piso => ZONAS.find(z => piso <= z.hasta) || ZONAS[ZONAS.length - 1];

  if (!document.getElementById("to-style")) {
    const s = document.createElement("style"); s.id = "to-style";
    s.textContent =
      ".to-wrap{max-width:470px;margin:0 auto;padding:4px 8px 30px}" +
      ".to-hud{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin:8px 0}" +
      ".to-chip{display:inline-flex;gap:4px;border:1.5px solid var(--line,#888);border-radius:999px;padding:3px 10px;font-size:.72rem;font-weight:800}" +
      ".to-escena{position:relative;height:290px;border-radius:18px;overflow:hidden;transition:background .7s;box-shadow:0 12px 26px rgba(0,0,0,.35)}" +
      ".to-est{position:absolute;left:50%;bottom:0;transform:translateX(-50%);width:150px;height:290px;transition:all .7s}" +
      ".to-sol{position:absolute;font-size:36px;z-index:3;transition:left .65s ease,bottom .65s ease;filter:drop-shadow(0 4px 4px rgba(0,0,0,.5))}" +
      ".to-deco{position:absolute;font-size:24px;z-index:1}" +
      ".to-etq{position:absolute;left:10px;top:10px;background:rgba(0,0,0,.55);color:#fff;border-radius:10px;padding:6px 10px;font-weight:800;font-size:.78rem;z-index:4}" +
      ".to-jefe{position:absolute;right:10px;top:10px;background:rgba(179,38,30,.92);color:#fff;border-radius:10px;padding:6px 10px;font-weight:800;font-size:.75rem;z-index:4}" +
      ".to-barra{height:12px;background:rgba(0,0,0,.25);border-radius:99px;margin-top:10px;overflow:hidden}" +
      ".to-barra i{display:block;height:100%;background:linear-gradient(90deg,#c9971f,#ffd76a);transition:width .6s}" +
      ".to-tiempo{height:8px;background:rgba(0,0,0,.2);border-radius:99px;margin-top:8px;overflow:hidden;display:none}" +
      ".to-tiempo i{display:block;height:100%;background:#b3261e}" +
      ".to-q{background:#fffaf0;color:#1c241e;border:1.5px solid rgba(217,182,78,.55);border-radius:18px;padding:14px 16px;margin-top:12px;box-shadow:0 10px 24px rgba(0,0,0,.25)}" +
      ".to-q p{margin:0 0 10px;font-weight:700;font-size:1.02rem;line-height:1.45}" +
      ".to-opt{display:flex;gap:10px;width:100%;text-align:left;padding:12px;border-radius:13px;background:#fff;border:2px solid #c9cec0;color:#1c241e;min-height:52px;font-weight:600;font-size:.95rem;cursor:pointer;margin-top:8px}" +
      ".to-opt.ok{background:#e6f4ea;border-color:#1f7a3d}.to-opt.ko{background:#fbeae7;border-color:#b3372a}" +
      ".to-opt:disabled{cursor:default;opacity:.92}.to-opt.oculta{visibility:hidden}" +
      ".to-msg{min-height:1.3em;font-weight:800;text-align:center;margin-top:10px}" +
      ".to-rank{margin-top:12px}.to-rank div{display:flex;justify-content:space-between;padding:6px 10px;border-radius:9px;background:var(--card2,rgba(0,0,0,.06));margin-top:5px;font-size:.88rem}" +
      "@media (prefers-reduced-motion:reduce){.to-sol,.to-est,.to-barra i{transition:none}}";
    document.head.appendChild(s);
  }

  let T = null; // partida
  window.__torreReset = () => { if (T && T.timer) clearInterval(T.timer); T = null; }; /* v417: cambiar de curso cierra la subida */
  function record() { const s = st(); return ((s.juegos || {}).torre || {}).record || 0; }
  function preguntaPara(piso) {
    const A = AOg(), s = st(), z = zonaDe(piso);
    const pool = A.bank(s.course).filter(q => !T.usadas[q.id]);
    if (!pool.length) return null;
    const esJefe = piso % 10 === 0;
    let fuente;
    if (piso >= 21) { // arriba: tus fallos y SRS mandan
      const mv = (map, q) => A.memVal ? A.memVal(map, q) : (map || {})[q.id];
      const fallos = pool.filter(q => (mv(s.fails, q) || 0) > 0);
      const due = pool.filter(q => { const r = mv(s.srs, q); return r && r.due <= Date.now(); });
      fuente = fallos.length && Math.random() < 0.6 ? fallos : due.length && Math.random() < 0.5 ? due : null;
    }
    if (!fuente) {
      const difs = esJefe ? [z.dif[z.dif.length - 1]] : z.dif;
      fuente = pool.filter(q => difs.includes(q.d || "M"));
      if (!fuente.length) fuente = pool;
      const nuevas = fuente.filter(q => !(A.memVal ? A.memVal(s.seen, q) : s.seen[q.id]));
      if (nuevas.length && piso < 21) fuente = nuevas;
    }
    const q = fuente[Math.floor(Math.random() * fuente.length)];
    T.usadas[q.id] = 1;
    return q;
  }
  function escenaHTML(piso) {
    const z = zonaDe(piso);
    const dentro = ((piso - 1) % 10); // 0..9 dentro de la zona
    const bottom = 10 + dentro * 24;
    const left = dentro % 2 ? "calc(50% + 52px)" : "calc(50% - 90px)";
    return '<div class="to-escena" style="background:' + z.cielo + '">' +
      '<div class="to-est" style="' + z.est + '"></div>' +
      z.deco.map(d => '<span class="to-deco" style="left:' + d[1] + ';bottom:' + d[2] + '">' + d[0] + "</span>").join("") +
      '<div class="to-etq">' + z.ico + " " + esc(z.n) + " · piso " + piso + "</div>" +
      (piso % 10 === 0 ? '<div class="to-jefe">👹 JEFE: ' + esc(z.jefe) + "</div>" : "") +
      '<div class="to-sol" style="left:' + left + ";bottom:" + bottom + 'px">' + ((window.AO_avatarFicha && window.AO_avatarFicha().e) || "🪖") + "</div></div>" +
      '<div class="to-barra"><i style="width:' + ((dentro + 1) * 10) + '%"></i></div>';
  }
  function hudHTML() {
    return '<div class="to-hud"><span class="to-chip">🏢 Piso ' + T.piso + "</span>" +
      '<span class="to-chip">' + "❤️".repeat(Math.max(T.vidas, 0)) + "🖤".repeat(3 - Math.max(T.vidas, 0)) + "</span>" +
      '<span class="to-chip">🔥 Racha ' + T.racha + "</span>" +
      '<span class="to-chip">⭐ Récord: piso ' + Math.max(record(), T.piso) + "</span>" +
      (T.comodin ? '<button class="to-chip" id="toComodin" style="cursor:pointer">✂️ 50:50</button>' : "") + "</div>";
  }
  async function rankingHTML() {
    const s = st();
    try {
      const r = await fetch("/api/torre/ranking?curso=" + encodeURIComponent(s.course));
      const d = await r.json();
      if (!d.rows || !d.rows.length) return '<div class="to-rank"><b>🏆 Ranking semanal · tu curso</b><div><span>Aún nadie ha subido esta semana. Sé el primero 🪖</span></div></div>';
      return '<div class="to-rank"><b>🏆 Ranking semanal · piso más alto (tu curso)</b>' +
        d.rows.slice(0, 10).map((x, i) => "<div><span>" + ["🥇", "🥈", "🥉"][i] || (i + 1) + "." + " " + esc(x.name) + " · " + esc(zonaDe(x.piso).n) + "</span><b>piso " + x.piso + "</b></div>").join("") + "</div>";
    } catch (e) { return ""; }
  }
  async function intro() {
    T = null;
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>La torre de la guardia 🗼</h1></div><div class="to-wrap">' +
      escenaHTML(1) +
      '<div class="card" style="margin-top:12px"><b>Subida sin fin: ¿hasta qué piso llegas?</b>' +
      '<p class="small" style="line-height:1.55">Cada acierto, <b>un piso</b>. Tienes <b>3 vidas</b> y cada <b>10 pisos cambia el mundo</b>: 🌳 cuartel → 🏰 fortaleza → 🌙 castillo → ☁️ nubes → 🪐 espacio, con un <b>jefe</b> guardando la puerta. Las preguntas son de tu curso y cada vez más difíciles: arriba te esperan tus fallos y el contrarreloj. En los pisos 5, 15, 25… hay <b>cofre</b> 🎁 con comodín 50:50, y tras cada jefe, <b>descanso</b> ⛺ que recupera una vida.</p>' +
      '<button class="btn btn-green btn-block" id="toGo">🪖 ¡A escalar!</button>' +
      '<p class="small muted" style="margin:8px 0 0">Tu récord: piso ' + record() + ". Con cuenta, tu marca entra en el ranking semanal de tu curso.</p></div>" +
      '<div id="toRank"></div></div>';
    $("#toGo").onclick = () => {
      T = { piso: 1, vidas: 3, racha: 0, mejorRacha: 0, usadas: {}, comodin: 0, xp: 0, respondida: false, timer: null };
      AOg().marcaDia && AOg().marcaDia();
      turno();
    };
    const rk = await rankingHTML(); const box = $("#toRank"); if (box) box.innerHTML = rk;
  }
  function turno() {
    const q = preguntaPara(T.piso);
    if (!q) return fin("Te has quedado sin preguntas nuevas en tu curso. ¡Leyenda! 🏆");
    T.q = q; T.respondida = false;
    const orden = shuffle(q.o.map((_, i) => i));
    T.orden = orden;
    const z = zonaDe(T.piso);
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>La torre de la guardia 🗼</h1></div><div class="to-wrap">' +
      hudHTML() + escenaHTML(T.piso) +
      '<div class="to-tiempo" id="toTiempo"><i></i></div>' +
      '<div class="to-q"><span class="badge">' + esc(q.t || "") + "</span> " +
      (T.piso % 10 === 0 ? '<span class="badge badge-gold">👹 JEFE · ' + esc(z.jefe) + "</span>" : "") +
      (T.piso % 10 === 5 ? '<span class="badge badge-gold">🎁 Cofre en este piso</span>' : "") +
      "<p style=\"margin-top:8px\">" + esc(q.q) + "</p>" +
      orden.map((oi, pos) => '<button class="to-opt" data-o="' + oi + '"><b>' + "ABCD"[pos] + ".</b> " + esc(q.o[oi]) + "</button>").join("") +
      '<div class="to-msg" id="toMsg"></div></div></div>';
    $$(".to-opt").forEach(b => b.onclick = () => responde(parseInt(b.getAttribute("data-o"), 10), b));
    const bc = $("#toComodin");
    if (bc) bc.onclick = () => {
      T.comodin--; bc.remove();
      const malas = $$(".to-opt").filter(b => parseInt(b.getAttribute("data-o"), 10) !== q.a);
      shuffle(malas).slice(0, 2).forEach(b => b.classList.add("oculta"));
      AOg().toast && AOg().toast("✂️ 50:50 usado");
    };
    if (z.tiempo) {
      const barra = $("#toTiempo"); barra.style.display = "block";
      const i = barra.querySelector("i"); const t0 = Date.now();
      clearInterval(T.timer);
      T.timer = setInterval(() => {
        const queda = 1 - (Date.now() - t0) / (z.tiempo * 1000);
        if (i) i.style.width = Math.max(0, queda * 100) + "%";
        if (queda <= 0) { clearInterval(T.timer); if (!T.respondida) responde(-1, null); }
      }, 100);
    }
  }
  function responde(i, btn) {
    if (T.respondida) return;
    T.respondida = true;
    clearInterval(T.timer);
    const A = AOg(), q = T.q, ok = i === q.a;
    $$(".to-opt").forEach(b => { b.disabled = true; const j = parseInt(b.getAttribute("data-o"), 10); if (j === q.a) b.classList.add("ok"); else if (j === i) b.classList.add("ko"); });
    T.xp += A.registraRespuesta ? A.registraRespuesta(q, ok, { capKey: "torrePreguntas", capMax: 40 }) : 0;
    const msg = $("#toMsg");
    if (ok) {
      T.racha++; T.mejorRacha = Math.max(T.mejorRacha, T.racha);
      A.sfxGood && A.sfxGood();
      let extra = "";
      if (T.piso % 10 === 5) { T.comodin++; extra = " 🎁 ¡Cofre! Comodín 50:50 ganado."; }
      if (T.piso % 10 === 0) {
        if (T.vidas < 3) { T.vidas++; extra += " ⛺ Descanso: recuperas una vida."; }
        extra += " 👹 ¡Jefe derrotado! Nueva zona: " + zonaDe(T.piso + 1).ico + " " + zonaDe(T.piso + 1).n + ".";
        A.confetti && A.confetti(); A.fanfare && A.fanfare();
      }
      msg.textContent = "✅ ¡Un piso más!" + extra + (q.x ? " " + q.x : "");
      T.piso++;
      setTimeout(() => { if (T) turno(); }, 1500);
    } else {
      T.vidas--; T.racha = 0;
      A.sfxBad && A.sfxBad();
      msg.textContent = (i === -1 ? "⏱️ ¡Tiempo! " : "❌ ") + "Pierdes una vida. Ese fallo va a tu memoria y reaparece más arriba." + (q.x ? " " + q.x : "");
      setTimeout(() => {
        if (!T) return;
        if (T.vidas <= 0) fin();
        else turno();
      }, 2100);
    }
  }
  async function fin(motivo) {
    clearInterval(T.timer);
    const A = AOg(), s = st();
    const pisoFinal = T.piso - (T.vidas <= 0 ? 0 : 1);
    const marca = Math.max(1, pisoFinal);
    s.juegos = s.juegos || {};
    const antes = record();
    s.juegos.torre = { record: Math.max(antes, marca), partidas: ((s.juegos.torre || {}).partidas || 0) + 1 };
    A.save && A.save();
    const xpFin = A.awardXP ? A.awardXP(Math.min(60, marca * 2), "torre", 60) : 0;
    const nuevoRecord = marca > antes;
    if (nuevoRecord && marca >= 10) { A.confetti && A.confetti(); A.fanfare && A.fanfare(); }
    // marca al ranking semanal (solo con cuenta; el servidor lo comprueba)
    let rankMsg = "";
    try {
      const r = await fetch("/api/torre/marca", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ curso: s.course, piso: marca }) });
      const d = await r.json();
      rankMsg = d.ok ? "🏆 Marca guardada en el ranking semanal de tu curso." : "Crea tu cuenta gratis para entrar en el ranking semanal.";
    } catch (e) { rankMsg = ""; }
    const z = zonaDe(marca);
    view().innerHTML = '<div class="view-head"><a class="back" href="#/entrenar">←</a><h1>La torre de la guardia 🗼</h1></div><div class="to-wrap">' +
      escenaHTML(marca) +
      '<div class="card" style="margin-top:12px;text-align:center"><div style="font-size:2.6rem">' + (marca >= 41 ? "🪐" : marca >= 31 ? "☁️" : marca >= 21 ? "🌙" : marca >= 11 ? "🏰" : "🪖") + "</div>" +
      "<h3 style=\"margin:4px 0\">Llegaste al piso " + marca + " · " + z.ico + " " + esc(z.n) + "</h3>" +
      (motivo ? '<p class="small">' + esc(motivo) + "</p>" : "") +
      '<p class="small">Mejor racha 🔥 ' + T.mejorRacha + " · XP de la subida ⭐ " + (T.xp + xpFin) +
      (nuevoRecord ? " · <b>¡Nuevo récord personal!</b>" : " · Tu récord: piso " + Math.max(antes, marca)) + "</p>" +
      '<p class="small muted">' + esc(rankMsg) + "</p>" +
      '<button class="btn btn-green btn-block" id="toOtra">🪖 Escalar otra vez</button>' +
      '<div class="t-nav" style="justify-content:center;margin-top:10px"><a class="btn btn-ghost" href="https://wa.me/?text=' + encodeURIComponent("🗼 He llegado al piso " + marca + " (" + z.n + ") en La torre de la guardia de MICABO. ¿Me superas? https://micabo.es") + '" target="_blank" rel="noopener">📲 Retar por WhatsApp</a></div></div>' +
      '<div id="toRank"></div></div>';
    $("#toOtra").onclick = intro;
    T = null;
    const rk = await rankingHTML(); const box = $("#toRank"); if (box) box.innerHTML = rk;
  }
  window.vTorre = intro;
})();
