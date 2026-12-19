/* ===== EDITE AQUI: seus projetos =====
   cat: Sites | Lojas | Blogs | Landing pages | Sistemas
   url: link do site no ar   |  tags: tecnologias  |  cor: cor do cartão */
const PROJETOS=[
 {nome:"PSYCHORecords",cat:"Sites",desc:"Um selo para música sem medo de ser diferente — da captação ao master, descubra os lançamentos e o estúdio.",tags:"música, estúdio, gravadora",url:"https://psycho-records.ss-mauricio-developer.workers.dev/",imagem:"assets/img/psychorecords.png",cor:"#6d28d9"},
 {nome:"SAMAÚMA",cat:"Sites",desc:"Aromas, sabores e cultura em criações artesanais feitas para transformar pequenos rituais em momentos especiais.",tags:"e-commerce, artesanal, cultura",url:"#",imagem:"assets/img/samauma.png",cor:"#0a7a43"},
 {nome:"Tormenta MC",cat:"Sites",desc:"Do boom bap ao reggae, mergulhe no universo autoral de Tormenta MC e descubra os lançamentos nas plataformas.",tags:"música independente, discografia",url:"https://tormentamc.ss-mauricio-developer.workers.dev/",imagem:"assets/img/tormenta-mc.png",cor:"#0369a1"},
 {nome:"Florzem",cat:"Sites",desc:"Piteiras de vidro feitas à mão, peças únicas e coleções para presentear — com envio para todo o Brasil.",tags:"e-commerce, vidro artesanal",url:"https://florzem.ss-mauricio-developer.workers.dev/",imagem:"assets/img/florzem.png",cor:"#be123c"},
 {nome:"Marina Doula",cat:"Sites",desc:"Acompanhamento de doula na gestação, no parto e no pós-parto, em Florianópolis e arredores.",tags:"doula, gestação, parto, pós-parto",url:"https://doula-marina.ss-mauricio-developer.workers.dev/",imagem:"assets/img/doula-marina.png",cor:"#a77963"},
 {nome:"Mestre Pop",cat:"Sites",desc:"Site institucional para Mestre Pop, apresentando sua trajetória na capoeira, métodos de ensino e portfólio.",tags:"site institucional, capoeira, portfólio",url:"https://mestrepop.ss-mauricio-developer.workers.dev/",imagem:"assets/img/mestre-pop.png",cor:"#68765a"}
];
/* ===== seus contatos ===== */
const EMAIL="ss.mauricio.developer@gmail.com", WHATS="5548991510965";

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

(()=>{
 const carousel=$("[data-experience-carousel]");
 if(!carousel)return;
 const track=carousel.querySelector(".experience-track");
 const slides=[...carousel.querySelectorAll(".experience-card")];
 const dotsContainer=carousel.querySelector("[data-experience-dots]");
 const counter=carousel.querySelector("[data-experience-counter]");
 const rotationButton=carousel.querySelector("[data-experience-rotation]");
 const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
 let current=0,rotationEnabled=!reducedMotion.matches,hovering=false,focused=false,timer;

 dotsContainer.innerHTML=slides.map((_,i)=>`<button class="experience-dot" type="button" aria-label="Ir para experiência ${i+1}" data-slide-to="${i}"></button>`).join("");
 const dots=[...dotsContainer.querySelectorAll(".experience-dot")];
 const showSlide=index=>{
  current=(index+slides.length)%slides.length;
  track.style.transform=`translateX(-${current*100}%)`;
  slides.forEach((slide,i)=>slide.setAttribute("aria-hidden",String(i!==current)));
  dots.forEach((dot,i)=>dot.setAttribute("aria-current",String(i===current)));
  counter.textContent=`${String(current+1).padStart(2,"0")} / ${String(slides.length).padStart(2,"0")}`;
 };
 const syncRotation=()=>{
  window.clearInterval(timer);
  if(rotationEnabled&&!hovering&&!focused&&!document.hidden)timer=window.setInterval(()=>showSlide(current+1),6500);
 };
 const updateRotationButton=()=>{
  rotationButton.textContent=rotationEnabled?"Pausar":"Continuar";
  rotationButton.setAttribute("aria-label",`${rotationEnabled?"Pausar":"Retomar"} avanço automático das experiências`);
 };
 carousel.querySelector("[data-experience-prev]").addEventListener("click",()=>{showSlide(current-1);syncRotation()});
 carousel.querySelector("[data-experience-next]").addEventListener("click",()=>{showSlide(current+1);syncRotation()});
 dots.forEach((dot,i)=>dot.addEventListener("click",()=>{showSlide(i);syncRotation()}));
 rotationButton.addEventListener("click",()=>{rotationEnabled=!rotationEnabled;updateRotationButton();syncRotation()});
 carousel.addEventListener("mouseenter",()=>{hovering=true;syncRotation()});
 carousel.addEventListener("mouseleave",()=>{hovering=false;syncRotation()});
 carousel.addEventListener("focusin",()=>{focused=true;syncRotation()});
 carousel.addEventListener("focusout",event=>{if(!carousel.contains(event.relatedTarget)){focused=false;syncRotation()}});
 carousel.addEventListener("keydown",event=>{
  if(event.key==="ArrowLeft"||event.key==="ArrowRight"){
   event.preventDefault();
   showSlide(current+(event.key==="ArrowRight"?1:-1));
   syncRotation();
  }
 });
 document.addEventListener("visibilitychange",syncRotation);
 updateRotationButton();
 showSlide(0);
 syncRotation();
})();
