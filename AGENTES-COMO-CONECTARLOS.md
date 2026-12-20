# 🤖 Cómo conectar tus agentes a MICABO

Guía corta para que los agentes que has creado trabajen **sobre el proyecto de verdad**, no sobre una
copia que luego hay que pegar a mano.

---

## La idea en una frase

**No se conectan a esta conversación** (ese puente no existe). Se conectan al **repositorio**, y todos
—tú, yo y ellos— trabajamos con las mismas reglas: una rama, un PR, un comprobador y una revisión antes
de que nada llegue a producción.

```
   Tú / yo                    Agente                    GitHub                Render
      │                          │                        │                     │
      │  escribimos en galon/    │  clona, rama, cambia    │                     │
      │                          │──► agente/mejora ─────► │                     │
      │                          │                        │  PR + check ✅       │
      │  revisas el PR ◄─────────┼────────────────────────┤                     │
      │  (o lo reviso yo)        │                        │  merge en main ────►│ despliega ~45 s
```

---

## Paso 1 · Los tres ficheros que ya están en el repo

Los he creado y probado. Un agente solo tiene que leer `AGENTS.md` y obedecer.

| Fichero | Para qué sirve |
|---|---|
| **`AGENTS.md`** | El contrato: mapa del repo, reglas de oro, qué no tocar, protocolo, diseño, banco de preguntas |
| **`tools/check.js`** + `npm run check` | Comprobador: sintaxis, rutas del router, ids duplicados, secretos, coherencia de versión |
| **`.github/PULL_REQUEST_TEMPLATE.md`** | Plantilla de PR: qué, por qué, cómo lo probó |
| **`.github/workflows/check.yml`** | Ejecuta el check solo en cada PR: si falla, sale la ❌ en GitHub |
| **`.github/CODEOWNERS`** | Te asigna la revisión obligatoria de todo |

Cualquier agente que sepa leer un repo (Codex, Claude Code, Cursor, Copilot, un script tuyo…) entiende
esto sin explicaciones extra.

---

## Paso 2 · Conectar cada agente al repo

El patrón es siempre el mismo, cambia el nombre de la herramienta:

### GitHub Copilot (el más fácil, ya está dentro de GitHub)
1. En GitHub: **Settings → Copilot → Policies** y activa *Copilot coding agent* para el repo.
2. En una issue, asigna la tarea a **Copilot**. Él abre una rama, hace los cambios y **abre un PR**.
3. Tú revisas el PR. El check corre solo.

### OpenAI Codex / Claude Code / Cursor (local o en la nube)
Dales **acceso al repo** con un token de **solo lectura de su propia cuenta** y estas tres órdenes:

```
Lee AGENTS.md completo antes de tocar nada.
Trabaja en la rama agente/<tema>. Nunca en main.
Antes de abrir PR ejecuta: npm run check
```

### Un agente propio (script, n8n, Make, etc.)
Necesita dos cosas: **clonar** el repo y **ejecutar comandos** (node, npm).
Con eso le basta:
```bash
git clone https://github.com/jcyebenes-hub/Academia-A-la-orden.git
cd Academia-A-la-orden
npm run check      # si falla, para
```

---

## Paso 3 · El permiso (y la parte que NO debes darles)

**No les des el token de Render.** No lo necesitan: Render despliega solo cuando se mezcla en `main`.

**No les des un token de GitHub con permiso de escritura sobre `main`.** Como mucho:

- Token **fine-grained**, *Only select repositories: Academia-A-la-orden*
- **Contents: Read** (no *Read and write*)
- **Pull requests: Read and write** ← esto es lo único que necesitan para proponer cambios
- Caducidad **7 días**

Así el peor escenario posible es: *un PR malo que se cierra*. Producción no se toca nunca.

> Si algún agente insiste en que necesita escribir en `main` o en Render para «funcionar», ese agente
> está mal diseñado para este proyecto.

---

## Paso 4 · El flujo de trabajo, en el día a día

1. **Tú o yo** detectamos algo: «los test salen con mucha información de golpe».
2. Se lo cuentas al agente con la frase exacta del problema (no con la solución técnica:
   *«entra en #/entrenar: quiero primero los apartados y dentro los modos»*).
3. El agente cambia, pasa `npm run check` y abre PR.
4. **Render Preview** te da una URL de vista previa del PR: se ve el cambio sin tocar la web pública.
5. Revisas (o reviso yo) y se mezcla → **producción en ~45 s**.

---

## Paso 5 · Reparto de trabajo que yo recomiendo

| Hazlo con agentes | Hazlo conmigo |
|---|---|
| Preguntas nuevas del banco (con fuente citada) | Decisiones de producto y de relato |
| Retoques visuales y de accesibilidad | Lo que se puede decir de Mamás en Acción |
| Rellenar huecos, corregir typos, ordenar CSS | Publicar, versionar y revisar antes del merge |
| Tests automáticos y comprobaciones | Backend, dinero y datos personales |
| Documentación y esquemas | Cualquier cosa que cambie la promesa del proyecto |

Motivo: yo tengo el contexto de meses (por qué la web dice lo que dice, qué se rechazó, qué está
pendiente). Ellos tienen mucha capacidad pero **cero memoria de esta conversación**: si no está en
`AGENTS.md`, no lo saben.

---

## Lo primero que le pediría a un agente (para probar que funciona)

Un encargo pequeño, cerrado y verificable:

> «Lee `AGENTS.md`. En `js/bank3.js` la pregunta #87 tiene un formato de opciones distinto al resto.
> Normalízala sin cambiar el contenido ni la respuesta correcta. Pasa `npm run check` y abre PR.»

Si eso sale limpio y con un PR bien escrito, el agente está conectado correctamente.
Si se pone a tocar diez ficheros, no ha leído `AGENTS.md`.

---

## Lo que falta para que esto funcione del todo

1. **Subir estos ficheros a GitHub.** Ya están en el workspace, pero sin publicar. Entran en el mismo
   push que la v279-v286 cuando me pases el `token.txt`.
2. **Activar el check en GitHub.** Al subir `.github/workflows/check.yml` se activa solo.
3. Decidir qué agente usas primero. Si es Copilot, en 10 minutos está funcionando.
