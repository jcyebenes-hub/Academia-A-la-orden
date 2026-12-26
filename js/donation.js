/* MICABO — Configuración de donaciones (edita con tus valores reales)
   Modelo: 100% gratis, donaciones voluntarias SIN contraprestación (nada queda
   bloqueado tras donar). Transparencia radical: costes y recaudación públicos.
   REGLA: solo URLs que existan de verdad — un enlace vacío no se muestra.
   NOTA v115: por petición del titular, el número de Bizum NO se muestra en
   pantalla ni en el chat; el botón «Copiar Bizum» lo lleva al portapapeles.
   (Sigue en este fichero porque el botón lo necesita en el cliente.) */
window.GALON_DONATE = {
  enabled: true,
  kofi: "" /* fuera hasta acceso verificado (Contable 25-12) */,   /* cuenta del proyecto (botón ☕ junto al Copiar Bizum) */
  paypal: "" /* fuera hasta acceso verificado (Contable 25-12) */, /* cuenta del dueño (Gmail), verificada 21-dic-2026: página de donación válida, una vez o mensual */
  liberapay: "",
  bizumRaw: "674381616",                      /* SOLO para el botón copiar — prohibido pintarlo en UI */
  bizumNum: "",                               /* oculto a petición del titular (v115) — no rellenar sin avisar */
  telegram: "https://t.me/galon_alertas",     /* canal comunidad + Alertas BOD (justificantes → muro) */
  /* COSTES REALES del proyecto (año normal, cifras 2026): */
  /*  Servidor Render plan gratis: 0 € (si crecemos: ~85 €/año, plan Starter 7 $/mes) */
  /*  Dominio micabo.es · Strato: ~10-15 €/año  ·  Email Resend (3.000/mes): 0 € */
  /*  IA chat Gemini plan gratis: 0 €  ·  SIM del WhatsApp del proyecto: ~30 €/año */
  annualGoal: 40,                             /* meta anual real ≈ dominio + SIM */
  raisedNet: 0, goalLabel: "mantenimiento ~40 €/año", updatedAt: "2026-12-25"                                   /* lo recaudado este año (actualízalo a mano) */
};
