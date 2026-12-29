/* MICABO v376 modal propio accesible (sustituye confirm/alert nativos) */
(function(){"use strict";
function esc(s){return String(s==null?"":s).replace(/[&<>\"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
window.micaboModal=function(msg,opts){opts=opts||{};return new Promise(function(resolve){
 var prev=document.activeElement,bg=document.createElement("div");bg.className="micabo-modal-bg";
 bg.innerHTML='<div class="micabo-modal" role="alertdialog" aria-modal="true" aria-labelledby="mmTitle" aria-describedby="mmMsg"><h3 id="mmTitle">'+esc(opts.titulo||"MICABO")+'</h3><p id="mmMsg">'+esc(msg).replace(/\n/g,"<br>")+'</p><div class="micabo-modal-btns">'+(opts.soloOk?"":'<button type="button" class="btn btn-ghost" data-mm="0">'+esc(opts.cancelar||"Cancelar")+'</button>')+'<button type="button" class="btn '+(opts.peligro?"btn-danger":"btn-green")+'" data-mm="1">'+esc(opts.ok||(opts.soloOk?"Entendido":"Sí, continuar"))+'</button></div></div>';
 document.body.appendChild(bg);
 function done(v){document.removeEventListener("keydown",key,true);bg.remove();if(prev&&prev.focus)prev.focus();resolve(v)}
 function key(e){if(e.key==="Escape"){e.preventDefault();done(false)}if(e.key==="Tab"){var b=bg.querySelectorAll("button");if(!b.length)return;var f=b[0],l=b[b.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}}
 document.addEventListener("keydown",key,true);
 bg.addEventListener("click",function(e){if(e.target===bg)done(false);var b=e.target.closest("[data-mm]");if(b)done(b.getAttribute("data-mm")==="1")});
 var ok=bg.querySelector('[data-mm="1"]'),cancel=bg.querySelector('[data-mm="0"]');
 (opts.peligro&&cancel?cancel:ok).focus();
})};
window.micaboConfirm=function(msg,opts){return window.micaboModal(msg,opts)};
window.micaboAlert=function(msg){return window.micaboModal(msg,{soloOk:true})};
})();
