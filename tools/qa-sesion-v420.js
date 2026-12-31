/* QA v420 · arranque REAL ejecutando los JS servidos (Node vm + DOM mínimo).
   No simula la lógica: carga puerta/data/convocatorias/clases/cloud/app tal
   cual y comprueba recarga directa #/home invitado y registrado, sin red,
   puerta de 10, cambio de curso, caducada y mergeStates completo. */
"use strict";
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const ROOT = path.join(__dirname, "..");
const lee = f => fs.readFileSync(path.join(ROOT, f), "utf8");

class El {
  constructor(tag) {
    this.tagName = (tag || "div").toUpperCase();
    this.children = []; this.style = {}; this.dataset = {};
    this._attrs = {}; this._html = ""; this.textContent = ""; this.className = "";
    this._qs = {};
    const self = this;
    this.classList = {
      _s: new Set(),
      add(c) { this._s.add(c); }, remove(c) { this._s.delete(c); },
      toggle(c, on) { if (on === undefined) on = !this._s.has(c); on ? this._s.add(c) : this._s.delete(c); return on; },
      contains(c) { return this._s.has(c); }
    };
    Object.defineProperty(this, "innerHTML", {
      get() { return self._html; },
      set(v) { self._html = String(v); self.children = [new El("span")]; }
    });
  }
  setAttribute(k, v) { this._attrs[k] = String(v); }
  getAttribute(k) { return k in this._attrs ? this._attrs[k] : null; }
  removeAttribute(k) { delete this._attrs[k]; }
  addEventListener() {} removeEventListener() {}
  appendChild(c) { this.children.push(c); return c; }
  remove() { this._removed = true; }
  focus() {} click() { if (this.onclick) this.onclick({ preventDefault() {} }); }
  querySelector(s) { return this._qs[s] || (this._qs[s] = new El("div")); }
  querySelectorAll() { return []; }
  closest() { return null; }
  scrollIntoView() {}
}

function entorno(op) {
  op = op || {};
  const store = new Map(Object.entries(op.local || {}));
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k)
  };
  Object.defineProperty(localStorage, "length", { get: () => store.size });
  localStorage.key = i => [...store.keys()][i];
  // Object.keys(localStorage) en cloud: exponer claves como propiedades
  const syncKeys = () => { for (const k of Object.keys(localStorage)) if (!["getItem","setItem","removeItem","key","length"].includes(k)) delete localStorage[k]; for (const k of store.keys()) localStorage[k] = store.get(k); };
  const lsSet = localStorage.setItem, lsDel = localStorage.removeItem;
  localStorage.setItem = (k, v) => { lsSet(k, v); syncKeys(); };
  localStorage.removeItem = k => { lsDel(k); syncKeys(); };
  syncKeys();

  const els = {};
  const document = {
    _els: els,
    querySelector(s) { return els[s] || (els[s] = new El("div")); },
    querySelectorAll() { return []; },
    getElementById(id) { return els["#" + id] || (els["#" + id] = new El("div")); },
    createElement(t) { return new El(t); },
    addEventListener() {},
    body: new El("body"), head: new El("head"), documentElement: new El("html"),
    hidden: false
  };
  document.body.contains = () => true;
  const timers = [];
  const calls = [];
  const fetchStub = op.fetch || (async () => ({ ok: false, status: 401, json: async () => ({ error: "Sin sesión" }) }));
  const ctx = {
    console, document, localStorage,
    location: { hash: op.hash || "#/home", search: op.search || "", hostname: "micabo.es", href: "https://micabo.es/app.html" + (op.hash || "#/home"), reload() {} },
    history: { replaceState(a, b, url) { ctx.location.hash = url; } },
    navigator: {},
    fetch: (url, opt) => { calls.push({ url: String(url), opt: opt || {} }); return fetchStub(String(url), opt || {}); },
    setTimeout: (fn) => { timers.push(fn); return timers.length; },
    clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: fn => { timers.push(() => fn(0)); return 1; },
    URLSearchParams, URL, Blob: class {}, Date, Math, JSON, Promise, Set, Map, Object, Array, String, Number, Boolean, RegExp, Error, parseInt, parseFloat, isNaN, encodeURIComponent, decodeURIComponent
  };
  ctx.window = ctx; ctx.globalThis = ctx; ctx.self = ctx;
  ctx.addEventListener = () => {}; ctx.removeEventListener = () => {};
  ctx.scrollTo = () => {};
  vm.createContext(ctx);
  const carga = f => vm.runInContext(lee(f), ctx, { filename: f });
  const flush = async (n) => {
    for (let i = 0; i < (n || 30); i++) {
      await Promise.resolve();
      while (timers.length) { const fn = timers.shift(); try { fn(); } catch (e) {} await Promise.resolve(); }
    }
    await Promise.resolve();
  };
  return { ctx, document, els, store, calls, carga, flush, timers };
}
const resp = (status, body) => ({ ok: status >= 200 && status < 300, status, json: async () => body });

(async () => {
  /* 1 · mergeStates completo (cloud real) */
  {
    const e = entorno({});
    e.carga("js/cloud.js");
    const m = e.ctx.mergeStates(
      { name: "Recluta", xp: 10, course: "perm", updatedAt: 2, seguimiento: { "perm:1:1": { estado: "curso", fecha: "2026-12-30" } }, mazos: [{ id: "a", cards: [1] }], pfu: { edad: 30, sexo: "M", historial: [{ d: 1 }] }, juegos: { xpDia: 5, semana: { id: "S", porCurso: { perm: { contadores: { retos: 2 }, cobradas: { x: 1 } } } } }, cardsDone: 3, opts: { auto: false }, sound: false },
      { name: "Ana", xp: 99, course: "cabo", updatedAt: 1, seguimiento: { "perm:1:1": { estado: "hecho", clase: 1, fecha: "2026-12-31" }, "cabo:1:1": { estado: "hecho", fecha: "2026-12-01" } }, mazos: [{ id: "b", cards: [1, 2] }], pfu: { edad: 31, sexo: "M", historial: [{ d: 2 }] }, juegos: { maratonBest: 7, semana: { id: "S", porCurso: { perm: { contadores: { retos: 1 } } } } }, cardsDone: 9, donation: { visto: 1 }, campoFuturo: { z: 1 } }
    );
    assert.strictEqual(m.name, "Ana"); assert.strictEqual(m.xp, 99); assert.strictEqual(m.cardsDone, 9);
    assert.strictEqual(m.seguimiento["perm:1:1"].estado, "hecho", "seguimiento por fecha");
    assert.ok(m.seguimiento["cabo:1:1"], "seguimiento remoto no se pierde");
    assert.strictEqual(m.mazos.length, 2, "mazos por id");
    assert.strictEqual(m.pfu.historial.length, 2, "PFU historial unido");
    assert.strictEqual(m.juegos.maratonBest, 7); assert.strictEqual(m.juegos.semana.porCurso.perm.contadores.retos, 2, "misiones por curso al máximo");
    assert.strictEqual(m.opts.auto, false); assert.strictEqual(m.sound, false); assert.strictEqual(m.donation.visto, 1);
    assert.deepStrictEqual(m.campoFuturo, { z: 1 }, "campo futuro del servidor no se borra en el POST");
    console.log("ok mergeStates completo");
  }

  const cargaApp = e => { e.carga("js/data.js"); e.carga("js/puerta.js"); e.carga("js/convocatorias.js"); e.carga("js/clases-tutor.js"); e.carga("js/temario-cabo26.js"); e.carga("js/temario-cabo1.js"); e.carga("js/temario-perm.js"); e.carga("js/teoria-idx.js"); e.carga("js/cloud.js"); e.carga("js/app.js"); };

  /* 2 · recarga directa #/home INVITADO (crítico v419: no quedarse cargando) */
  {
    const e = entorno({ hash: "#/home", fetch: async url => url.includes("/api/beat") ? resp(200, { total: 0, users: [] }) : resp(401, { error: "Sin sesión" }) });
    cargaApp(e); await e.flush();
    const html = e.document.querySelector("#view").innerHTML;
    assert.ok(html.includes("A sus órdenes"), "home invitado pinta");
    assert.ok(!html.includes("Cargando tu academia"), "no se queda cargando");
    assert.ok(html.includes("Seguir probando (10 preguntas)"), "puerta estable en home");
    assert.ok(html.includes("Clases de muestra") && html.includes("Ranking"));
    assert.ok(!html.includes("Misiones de esta semana"), "sin misiones invitado");
    assert.strictEqual(e.document.querySelector("#xpChip").style.display, "none", "sin XP invitado");
    assert.strictEqual(e.calls.filter(c => c.url.includes("/api/me")).length, 1, "un solo /api/me");
    // puerta: test de 10 abre y no se corta
    e.ctx.galonStart({ course: "cabo", filter: "all", n: 10, mode: "study", label: "Prueba" });
    assert.strictEqual(e.ctx.location.hash, "#/test");
    assert.strictEqual(JSON.parse(e.store.get("galon_puertaUsadas")), 10);
    e.ctx.render(); await e.flush(5);
    assert.ok(e.document.querySelector("#view").innerHTML.length > 50, "test pinta tras consumir la prueba");
    assert.ok(!e.document.querySelector("#view").innerHTML.includes("Tu cuenta gratuita"), "la puerta no corta el test abierto");
    // temario invitado con clases muestra
    e.ctx.location.hash = "#/temario"; e.ctx.render(); await e.flush(5);
    const tem = e.document.querySelector("#view").innerHTML;
    assert.ok(tem.includes("Clases de muestra"), "temario invitado con muestra");
    assert.ok(!tem.includes("Ver mi seguimiento completo"), "sin seguimiento personal invitado");
    // ranking invitado visible
    e.ctx.location.hash = "#/ranking"; e.ctx.render(); await e.flush(5);
    assert.ok(e.document.querySelector("#view").innerHTML.includes("viendo el ranking como invitado"));
    console.log("ok arranque #/home invitado + puerta 10 + temario/ranking");
  }

  /* 3 · recarga directa #/home REGISTRADO */
  {
    const user = { id: "u1", name: "Ana Prueba", email: "a@b.es", curso: "cabo1", cursoElegido: true, plan: "free" };
    const remoto = { course: "cabo1", name: "Ana", xp: 500, streak: 3, seguimiento: { "cabo1:1:1": { estado: "hecho", fecha: "2026-12-31" } }, mazos: [{ id: "m1", cards: [1] }], pfu: { edad: 28, sexo: "F", historial: [] }, juegos: {}, ach: {}, cardsDone: 4, fails: {}, history: [], seen: {}, blanks: {}, srs: {}, stars: {}, notes: {}, tramita: {} };
    let post = null;
    const e = entorno({
      hash: "#/home",
      local: {
        galon_cabecera: JSON.stringify({ name: "Ana", xp: 500, cuenta: true, avatar: "" }),
        galon_stateOwner: JSON.stringify("u1"),
        galon_state: JSON.stringify({ course: "cabo1", name: "Ana", xp: 500, streak: 3, fails: {}, history: [], seguimiento: {} }),
        galon_solicitud: JSON.stringify({ dni: "x" }), galon_duelo_toks: JSON.stringify({ d: "t" })
      },
      fetch: async (url, opt) => {
        if (url.includes("/api/me")) return resp(200, { user });
        if (url.includes("/api/progress") && opt.method === "POST") { post = JSON.parse(opt.body).state; return resp(200, { ok: true }); }
        if (url.includes("/api/progress")) return resp(200, { state: remoto });
        if (url.includes("/api/beat")) return resp(200, { total: 1, users: ["Ana"] });
        if (url.includes("/api/curso")) return resp(200, { ok: true, user: Object.assign({}, user, { curso: JSON.parse(opt.body).curso }) });
        return resp(404, {});
      }
    });
    cargaApp(e); await e.flush();
    const html = e.document.querySelector("#view").innerHTML;
    assert.ok(html.includes("Ana"), "home registrado pinta nombre");
    assert.ok(!html.includes("Cargando tu academia"));
    assert.ok(html.includes("Misiones de esta semana"), "misiones dentro");
    assert.ok(post && post.seguimiento["cabo1:1:1"] && post.mazos.length === 1 && post.pfu.edad === 28, "POST no borra seguimiento/mazos/PFU");
    // formatos al cambiar curso + aviso a cuenta
    assert.strictEqual(e.ctx.AO.formatoExamen("cabo1"), "50+5 preguntas · 60 min");
    assert.strictEqual(e.ctx.AO.formatoExamen("perm"), "100 preguntas · 120 min");
    assert.strictEqual(e.ctx.AO.cambiaCurso("perm"), true);
    await e.flush(5);
    assert.ok(e.calls.some(c => c.url.includes("/api/curso")), "cambiaCurso avisa a la cuenta");
    // caducada: fuera datos y tokens
    e.ctx.cloudSesionCaducada(); await e.flush(5);
    const st = JSON.parse(e.store.get("galon_state"));
    assert.strictEqual(st.xp, 0); assert.deepStrictEqual(st.seguimiento, {}); assert.deepStrictEqual(st.juegos, {});
    assert.ok(!e.store.has("galon_solicitud") && !e.store.has("galon_duelo_toks"), "limpieza solicitud/tokens");
    assert.ok(e.document.querySelector("#view").innerHTML.includes("Seguir probando"), "tras caducar, home invitado coherente");
    console.log("ok arranque #/home registrado + formatos + caducada");
  }

  /* 4 · sin red en #/cuenta: sin bucle, pista intacta */
  {
    const e = entorno({
      hash: "#/cuenta",
      local: { galon_cabecera: JSON.stringify({ name: "Ana", xp: 5, cuenta: true }), galon_stateOwner: JSON.stringify("u1"), galon_state: JSON.stringify({ course: "cabo", name: "Ana", xp: 5 }) },
      fetch: async url => url.includes("/api/beat") ? resp(200, { total: 0, users: [] }) : resp(503, { error: "caído" })
    });
    cargaApp(e); await e.flush(60);
    const mes = e.calls.filter(c => c.url.includes("/api/me")).length;
    assert.ok(mes <= 3, "sin bucle render+fetch en #/cuenta (me=" + mes + ")");
    assert.ok(e.store.has("galon_cabecera"), "5xx no borra la pista");
    assert.ok(e.document.querySelector("#view").innerHTML.includes("Sin conexión"), "error distinguido de invitado");
    console.log("ok sin red #/cuenta sin bucle (me=" + mes + ")");
  }

  /* 5 · landing: 5xx conserva pista, 401 invitado */
  for (const [status, conserva] of [[503, true], [401, false]]) {
    const e = entorno({
      local: { galon_cabecera: JSON.stringify({ name: "Ana", cuenta: true, avatar: "" }), galon_state: JSON.stringify({ xp: 5 }) },
      fetch: async () => resp(status, status === 401 ? { error: "Sin sesión" } : { error: "caído" })
    });
    e.document.querySelectorAll = () => [];
    e.carga("js/landing.js"); await e.flush(10);
    assert.strictEqual(e.store.has("galon_cabecera"), conserva, "landing " + status);
  }
  console.log("ok landing distingue 401/5xx");
  console.log("QA sesión v420: arranque real #/home invitado+registrado, puerta, sin red, merge y landing OK");
})().catch(e => { console.error("QA v420 FALLO:", e && e.stack || e); process.exit(1); });
