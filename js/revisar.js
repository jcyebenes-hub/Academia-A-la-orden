/* panel de revisión (antes inline; lote 5 CSP) */

(function(){
"use strict";
/* el token de admin ya no viaja en la URL: si un enlace antiguo lo trae, se limpia */
try { if (new URLSearchParams(location.search).has("t")) history.replaceState(null, "", location.pathname); } catch(e){}
const $ = s => document.querySelector(s);
const esc = s => String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const ALL = [].concat(window.QUESTIONS||[], window.QUESTIONS2||[], window.QUESTIONS3||[], window.QUESTIONS4||[], window.QUESTIONS5||[], window.QUESTIONS6||[]);
// cargar veredictos: fichero + localStorage
const V = Object.assign({}, window.VERDICTS || {});
try { Object.assign(V, JSON.parse(localStorage.getItem("galon_verdicts")||"{}")); } catch(e){}
const save = () => { try { localStorage.setItem("galon_verdicts", JSON.stringify(V)); } catch(e){} };
const state = { i: 0, list: [] };

function verdict(id){ const v=V[id]; return v?v.v:null; }
function applyFilters(){
  const c=$("#fCourse").value, st=$("#fState").value, q=$("#fSearch").value.trim().toLowerCase();
  state.list = ALL.filter(x=>{
    if(c && x.c!==c) return false;
    const v=verdict(x.id);
    if(st==="pend" && v) return false;
    if(st==="ok" && v!=="ok") return false;
    if(st==="ko" && v!=="ko") return false;
    if(st==="fix" && v!=="fix") return false;
    if(st==="gen" && !x.gen) return false;
    if(q && !( (x.q||"").toLowerCase().includes(q) || (x.r||"").toLowerCase().includes(q) )) return false;
    return true;
  });
  if(state.i >= state.list.length) state.i = 0;
  paint();
}
function paint(){
  const n=state.list.length, done=ALL.filter(x=>verdict(x.id)).length;
  $("#totBadge").textContent = "Banco: " + ALL.length + " preguntas";
  $("#penBadge").textContent = "Revisadas: " + done + "/" + ALL.length;
  $("#prog").style.width = Math.round(100*done/ALL.length) + "%";
  $("#progTxt").textContent = "Cola actual: " + n + " · Aprobadas " + ALL.filter(x=>verdict(x.id)==="ok").length + " · Rechazadas " + ALL.filter(x=>verdict(x.id)==="ko").length + " · Para corregir " + ALL.filter(x=>verdict(x.id)==="fix").length;
  const stage=$("#stage");
  if(!n){ stage.innerHTML='<p class="empty">Nada que mostrar con estos filtros. 🎉</p>'; return; }
  const x=state.list[state.i], v=verdict(x.id);
  const course={cabo:"CABO ET",cabo1:"CABO 1º",perm:"PERMANENTE"}[x.c]||x.c;
  stage.innerHTML='<div class="qcard">' +
    '<div class="meta"><span class="tag">'+esc(course)+'</span><span class="tag">'+esc(x.t)+'</span>' +
    '<span class="tag">Ref: '+esc(x.r||"—")+'</span>'+(x.gen?'<span class="tag gen">⚙️ generada</span>':'<span class="tag">✍️ artesanal</span>')+
    (v==='ok'?'<span class="tag st-ok">✔ aprobada</span>':v==='ko'?'<span class="tag st-ko">✖ rechazada</span>':v==='fix'?'<span class="tag st-fix">✎ para corregir</span>':'<span class="tag">pendiente</span>')+
    '<span style="margin-left:auto;font-size:11px;color:#8a8468">'+(state.i+1)+' / '+n+' · id '+esc(x.id)+'</span></div>' +
    '<p class="qtext">'+esc(x.q)+'</p>' +
    x.o.map((o,i)=>'<div class="opt'+(i===x.a?' ok':'')+'"><b>'+"ABCD"[i]+'.</b> '+esc(o)+(i===x.a?' ✅':'')+'</div>').join("") +
    '<p class="xpl"><b>Explicación:</b> '+esc(x.x||"—")+'</p>' +
    '<div class="acts"><button class="b-ok" data-a="ok">✅ Aprobar</button><button class="b-fix" data-a="fix">✎ Para corregir</button><button class="b-ko" data-a="ko">✖ Rechazar</button>' +
    '<button class="b-sm" data-a="skip">Siguiente →</button></div>' +
    '<textarea id="comment" placeholder="Comentario para el equipo (obligatorio al rechazar o corregir)…">'+esc((V[x.id]&&V[x.id].c)||"")+'</textarea></div>';
  stage.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>act(b.getAttribute("data-a")));
}
function act(a){
  if(a==="skip"){ state.i=(state.i+1)%state.list.length; paint(); return; }
  const x=state.list[state.i], c=$("#comment").value.trim();
  if((a==="ko"||a==="fix") && c.length<3){ micaboAlert("Escribe un comentario (mín. 3 caracteres) para rechazar o marcar corrección."); return; }
  V[x.id]={v:a,c:c,t:Date.now()};
  save();
  state.i=(state.i+1)%state.list.length;
  paint();
}
document.addEventListener("keydown",e=>{
  if(e.target.tagName==="TEXTAREA"||e.target.tagName==="INPUT")return;
  if(e.key==="1")act("ok"); else if(e.key==="2")act("fix"); else if(e.key==="3")act("ko");
  else if(e.key==="ArrowRight")act("skip");
});
["fCourse","fState","fSearch"].forEach(id=>{ $("#"+id).oninput=applyFilters; $("#"+id).onchange=applyFilters; });
$("#btnReset").onclick=async()=>{ if(await micaboConfirm("¿Borrar los veredictos guardados en este navegador?",{titulo:"Borrar veredictos",ok:"Borrar",peligro:true})){ localStorage.removeItem("galon_verdicts"); Object.keys(V).forEach(k=>delete V[k]); Object.assign(V,window.VERDICTS||{}); applyFilters(); } };
$("#btnDupes").onclick=()=>fetch("data/generacion-informe.json").then(r=>r.json()).then(d=>{
  micaboAlert("Informe de generación:\n\n· Hechos: "+d.hechos+"\n· Generadas: "+d.generadas+"\n· Banco total: "+d.total+"\n· Duplicados omitidos: "+d.duplicadosInternosOmitidos+"\n· Solapamientos con el artesanal: "+d.crucesConBancoExistente+"\n· Incidencias: "+(d.errores||[]).length);
}).catch(()=>micaboAlert("No se pudo cargar data/generacion-informe.json"));
$("#export").onclick=()=>{
  const js="/* MICABO — Veredictos del panel de revisión experta (revisar.html)\n   Formato: { \"id_de_pregunta\": { v: \"ok\" | \"ko\" | \"fix\", c: \"comentario\", t: 1690000000000 } }\n   Las preguntas con v:\"ko\" NO se sirven en la app. Exportado: "+new Date().toISOString()+" */\nwindow.VERDICTS = "+JSON.stringify(V,null,1)+";\n";
  const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([js],{type:"text/javascript"}));
  a.download="verdicts.js"; a.click();
};
applyFilters();
})();

