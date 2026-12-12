/* ===== EDITE AQUI: seus projetos =====
   cat: Sites | Lojas | Blogs | Landing pages | Sistemas
   url: link do site no ar   |  tags: tecnologias  |  cor: cor do cartão */
const PROJETOS=[
 {nome:"PSYCHORecords",cat:"Sites",desc:"Site desenvolvido por Maurício Silva.",tags:"site, responsivo",url:"#",imagem:"assets/img/psychorecords.png",cor:"#6d28d9"},
 {nome:"SAMAUMA",cat:"Sites",desc:"Site desenvolvido por Maurício Silva.",tags:"site, responsivo",url:"#",imagem:"assets/img/samauma.png",cor:"#0a7a43"},
 {nome:"Tormenta MC",cat:"Sites",desc:"Site desenvolvido por Maurício Silva.",tags:"site, responsivo",url:"https://tormentamc.ss-mauricio-developer.workers.dev/",imagem:"assets/img/tormenta-mc.png",cor:"#0369a1"},
 {nome:"Florzem",cat:"Sites",desc:"Site desenvolvido por Maurício Silva.",tags:"site, responsivo",url:"https://florzem.ss-mauricio-developer.workers.dev/",imagem:"assets/img/florzem.png",cor:"#be123c"}
];
/* ===== seus contatos ===== */
const EMAIL="contato@seudominio.com.br", WHATS="5548991510965";

const $=s=>document.querySelector(s);
const cats=["Todos",...new Set(PROJETOS.map(p=>p.cat))];
let atual="Todos";
function esc(t){return String(t).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function render(){
 $("#filters").innerHTML=cats.map(c=>`<button class="${c===atual?"on":""}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
 $("#grid").innerHTML=PROJETOS.filter(p=>atual==="Todos"||p.cat===atual).map(p=>`
 <a class="card" href="${esc(p.url)}" target="_blank" rel="noopener">
  ${p.imagem?`<div class="thumb"><img src="${esc(p.imagem)}" alt="Prévia do site ${esc(p.nome)}"></div>`:`<div class="thumb" style="background:linear-gradient(135deg,${esc(p.cor)},#111)">${esc(p.nome.slice(0,2).toUpperCase())}</div>`}
  <div class="cb"><small class="mono">${esc(p.cat)}</small><h3>${esc(p.nome)}</h3><p>${esc(p.desc)}</p><small class="mono" style="color:var(--mut)">${esc(p.tags)}</small><span class="go">Visitar site →</span></div></a>`).join("");
}
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button");if(b){atual=b.dataset.c;render()}});
$("#mail").href="mailto:"+EMAIL;$("#mail").textContent=EMAIL;
$("#wpp").href=$("#wa").href="https://wa.me/"+WHATS;
render();
