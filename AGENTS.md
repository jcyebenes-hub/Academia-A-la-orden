# AGENTS.md · Contrato de trabajo para agentes

> **Léelo entero antes de tocar nada.** Este fichero manda sobre cualquier otra intuición.
> Proyecto: **MICABO — Academia de Tropa** (academia gratuita para ascensos de tropa del Ejército de
> Tierra: Cabo, Cabo 1º y Permanencia). Sin ánimo de lucro. Producción:
> `https://academia-a-la-orden.onrender.com`
> Repo: `https://github.com/jcyebenes-hub/Academia-A-la-orden`

---

## 0 · Las cinco reglas que no se negocian

1. **Nunca escribas directamente en `main`.** Trabaja en `agente/<tema-corto>`, abre **Pull Request**.
   `main` despliega a producción automáticamente en ~45 s: un push ahí es un cambio en vivo para todos.
2. **Nunca toques secretos.** No hay claves en el repo, ni las metas. No pidas tokens de Render ni de
   GitHub con permiso de escritura. Si algo requiere credenciales, **para y avisa al dueño**.
3. **No inventes contenido de oposición.** Si no puedes citar la fuente (BOE, BOD, temario oficial
   `js/teoria-cabo.js`), no lo escribas. Los datos no verificables se marcan `PENDIENTE`, no se rellenan.
4. **Nada de terceros.** Prohibido copiar código, arte, logos o textos de otras academias. Adoptar
   *ideas* de interfaz sí; copiar su arte, su CSS o sus emblemas, no. Nada de emblemas oficiales de
   Policía Nacional, Guardia Civil ni del Ejército: este proyecto **no** los usa.
5. **Todo cambio pasa `npm run check`** antes de abrir PR. Si el check falla, el PR no existe.

---

## 1 · Mapa del repositorio (dónde está cada cosa)

```
index.html            Landing pública (sin dependencias externas; CSS y JS en línea)
app.html              Shell de la app (SPA). Solo cambia el ?v= del CSS/docs al versionar
sw.js                 Service worker (offline). CACHE = "alaorden-vNNN"
manifest.json         PWA
css/style.css         TODO el diseño. Sistemas: :root variables, .grid2/.grid3, .mode, .card, .btn
js/app.js             Motor de la SPA: estado, router (#/...), vistas. 5.000+ líneas. Empieza por leerlo
js/data.js            COURSES (cabo, cabo1, perm), config de examen, syllabus
js/bank2..157.js      153 bancos de preguntas. Cada fichero declara window.QUESTIONSnn = [...]
js/tema-tags.js       Reparto pregunta → tema oficial (tag por id)
js/verdicts.js        Veredictos de auditoría (ko = la pregunta no se muestra)
js/teoria-cabo.js     Temario (fuente de verdad para redactar preguntas)
js/temario*.js        Índices de temario por curso
js/convocatorias.js   Estados y fechas de convocatoria (GALON_CONVOS)
js/chat.js            Chat de dudas (window.abrirChat)
js/donation.js        Donaciones (Ko-fi / Bizum)
server.js             Servidor Node de producción (web + cuentas + bot + agenda)
tools/arranque.js     Arranque de los 3 motores en Render
tools/*.js            Utilidades (auditor, generador, clasificador, checks)
legal/                Términos, privacidad, cookies
marketing/            Materiales de comunicación (NO son parte de la app)
PENDIENTES-USUARIO.md Registro cronológico de TODO lo hecho. Se actualiza SIEMPRE
pdf/temarios/         49 PDFs (98 MB). Solo en el repo. No se copian al workspace
```

### Rutas de la app (router en `js/app.js`, función `render()`)
`#/home` · `#/entrenar` · `#/entrenar/<apartado>` · `#/test` · `#/results` · `#/stats` ·
`#/temario` · `#/leccion/<id>` · `#/convocatoria` · `#/mas` · `#/ranking` · `#/baremo` · `#/fisicas` ·
`#/tramita[/<curso>]` · `#/rincon` · `#/cards` · `#/exams` · `#/plan` · `#/duelo` · `#/logros` ·
`#/esquemas` · `#/normas` · `#/biblio` · `#/consulta` · `#/apoya` · `#/cuenta` · `#/ajustes`
Apartados de Entrenar: `examen`, `distancia` (solo Cabo 1º), `rapido`, `memoria`, `juegos`,
`temario`, `docs`.

---

## 2 · Cómo se trabaja aquí (protocolo)

```bash
# 1. Clonar (sin los PDFs, que son 98 MB)
git clone https://github.com/jcyebenes-hub/Academia-A-la-orden.git
cd Academia-A-la-orden

# 2. Instalar y comprobar que todo está sano ANTES de tocar nada
npm run check

# 3. Rama de trabajo
git checkout -b agente/mi-mejora

# 4. Servidor local (igual que en producción, sin backend)
npm run serve          # http://localhost:8080
```

**Al terminar, antes del PR:**

```bash
npm run check          # tiene que salir VERDE
```

Abre el PR con la plantilla. Describe: **qué** cambias, **por qué**, **cómo lo has probado**.

### Si el cambio toca la versión (casi siempre)
Tres sitios, **siempre juntos** (si uno se queda atrás, los móviles sirven caché vieja):

1. `js/app.js` → `window.APPV = "NNN"`
2. `sw.js` → `const CACHE = "alaorden-vNNN"`
3. `app.html` e `index.html` → `style.css?v=<siguiente>` (y `app.html` también para sus `.js` con `?v=`)

Y añade tu entrada al principio de `PENDIENTES-USUARIO.md` contando qué has cambiado y cómo lo has
comprobado. Ese fichero es la memoria del proyecto: sin él, el cambio no existe.

---

## 3 · Qué NO se toca nunca sin permiso explícito del dueño

| Zona | Por qué |
|---|---|
| `server.js`, `tools/arranque.js`, `tools/telegram-bot.js` | Toca backend en producción y credenciales |
| `legal/` | Textos legales: los revisa una persona |
| `js/donation.js` y cualquier dato de pago | Dinero real |
| `marketing/` | Comunicación pública: decide el dueño |
| `pdf/temarios/` | PDFs oficiales; se suben solo por el procedimiento de `NOTAS-REPO.md` |
| Cualquier mención a asociaciones | Hay compromisos escritos (Mamás en Acción). No se cambia el relato |
| Fijar curso desde un enlace | `app.html?curso=cabo1` está enlazado desde la landing: no romperlo |

---

## 4 · Reglas de diseño (para que no parezca otra app)

- **Paleta**: verde `#1f5c38` / verde oscuro `#143d26`, oro `#c9971f`, crema `#f3efe3`, tinta `#1d2a21`.
  Variables en `:root` de `css/style.css`. **Siempre variables, nunca hex sueltos.**
- **Tema oscuro**: existe (`html.dark`). Todo color nuevo debe tener su valor ahí o usar variables.
- **Tipografía**: `system-ui`. Sin fuentes externas (la app es offline).
- **Iconos**: SVG **propios**, en línea. Nada de Font Awesome, CDN ni imágenes remotas.
- **Móvil primero**: la mayoría de usuarios entran por teléfono. Prueba a 390 px **siempre**.
- **Accesibilidad obligatoria**: `aria-expanded` en desplegables, foco visible, `prefers-reduced-motion`.
- **Cero dependencias nuevas** sin justificarlo en el PR. La app es offline y carga 174 ficheros JS ya.
- Nada de emojis decorativos nuevos en la interfaz salvo donde ya los hay.

---

## 5 · Banco de preguntas: reglas de fabricación

- Cada nueva pregunta **cita su fuente** en el comentario de cabecera del fichero.
- `d` (dificultad) = `F` / `M` / `D`. `c` = curso (`cabo`, `cabo1`, `perm`). `id` correlativo y único.
- **4 opciones**, una correcta. Sin fugas (la correcta no puede ser la más larga siempre).
- Prohibido duplicar un id entre bancos. El check lo detecta.
- Si una pregunta queda dudosa, **no se publica**: se marca en `js/verdicts.js` como `ko`.
- Antes de redactar, **busca el literal** en `js/teoria-cabo.js` (`grep -c`). Si el tema no existe,
  **PAUSA** y avisa. No se inventa de memoria.

---

## 6 · Qué se comprueba con `npm run check`

1. `node --check` en todos los `.js`.
2. Que todo `#/ruta` que aparece en la app existe en el router.
3. IDs de preguntas duplicados entre bancos.
4. Preguntas con distinto número de opciones o sin respuesta válida.
5. Que no haya claves (`rnd_`, `ghp_`, `github_pat_`, `AIza`, `sk-`) en el repo.
6. Coherencia de versión: `APPV` == `alaorden-vNNN` == `?v=` del CSS.
7. Que no se hayan metido PDFs ni binarios grandes nuevos.

---

## 7 · Estilo de los PR (para que el dueño pueda decir «sí» rápido)

- **Un PR = un tema.** No mezcles «arreglo un typo» con «rediseño el menú».
- Título: `vNNN · área · qué hace` → `v287 · entrenar · añade repaso de fallos por bloque`.
- Incluye captura o descripción visual si toca interfaz.
- Si no estás seguro: abre **Draft PR** y pregunta. Mejor una pregunta que un destrozo.
- Si el check falla y no sabes por qué, **no lo fuerces**: explica el error en el PR.

---

## 8 · Contexto que conviene saber

- Producción corre en **Render**, plan gratuito, con autoDeploy desde `main`.
- La app es **offline-first**: el service worker cachea. Cualquier cambio visible necesita subir
  `CACHE` o los usuarios seguirán viendo lo viejo.
- **Transparencia radical** es la marca del proyecto: costes publicados (~40 €/año), contador de
  donaciones a cero hasta que haya justificante, cero promesas sin respaldo. Si un cambio hace que la
  web diga algo que no se puede demostrar, **no se hace**.
- El dueño es militar de tropa y este proyecto lo hace en su tiempo libre. Sé claro, breve y no
  rompas lo que funciona.
