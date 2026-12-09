/* Botón flotante "Subir arriba" para las páginas largas. Aparece al bajar un poco y queda encima del botón "Volver a MundyApps" si lo hay. */
(function(){
  if(document.getElementById("subir-arriba"))return;
  var css="#subir-arriba{position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(max(10px,env(safe-area-inset-bottom,0px)) + 44px);z-index:2147483000;width:44px;height:44px;border-radius:50%;border:1.5px solid #050E20;background:#7BE23A;color:#050E20;font:700 22px/1 'Segoe UI',system-ui,-apple-system,Arial,sans-serif;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 8px rgba(5,14,32,.4);opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .2s,transform .2s,visibility .2s}#subir-arriba.visible{opacity:.92;visibility:visible;transform:none}#subir-arriba:hover{opacity:1;filter:brightness(1.08)}#subir-arriba:focus-visible{outline:3px solid #fff;outline-offset:2px}@media print{#subir-arriba{display:none}}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  var b=document.createElement("button");b.id="subir-arriba";b.type="button";b.title="Subir arriba";b.setAttribute("aria-label","Subir arriba");b.textContent="↑";
  b.addEventListener("click",function(){var r=false;try{r=matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){}window.scrollTo({top:0,behavior:r?"auto":"smooth"})});
  document.body.appendChild(b);
  function revisar(){b.classList.toggle("visible",window.scrollY>400)}
  window.addEventListener("scroll",revisar,{passive:true});revisar();
})();
