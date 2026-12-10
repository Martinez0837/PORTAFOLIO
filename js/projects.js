// ===== Tarjetas: pintar, filtrar, acelerar, quitar =====
// Número que se muestra en "Velocidad total" (se anima de un valor a otro)
let shown=0;
// Suma el progreso de todos los proyectos x 3.2 y anima el contador
function updatePower(){
  const target=Math.round(projects.reduce((s,p)=>s+p.prog,0)*3.2),from=shown,t0=performance.now();
  (function step(t){const k=Math.min(1,(t-t0)/900);shown=Math.round(from+(target-from)*k);$('pl').textContent=shown.toLocaleString('es-CO');if(k<1)requestAnimationFrame(step)})(t0);
}
// Crea los botones de filtro a partir de las tecnologías de los proyectos
function renderFilters(){
  const tags=[...new Set(projects.flatMap(p=>p.tags))];
  if(filter!=='todos'&&!tags.includes(filter))filter='todos';
  $('filters').innerHTML=['todos',...tags].map(k=>`<button class="chip" data-f="${esc(k)}" aria-pressed="${filter===k}">${k==='todos'?'Todos ('+projects.length+')':esc(k)}</button>`).join('');
}
// Clic en un filtro
$('filters').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;filter=b.dataset.f;render()});
// Escribir en el buscador
$('q').addEventListener('input',e=>{q=e.target.value.toLowerCase();render()});

// Dibuja las tarjetas aplicando filtro y búsqueda
function render(){
  renderFilters();
  const list=projects.filter(p=>(filter==='todos'||p.tags.includes(filter))&&(!q||(p.title+p.desc+p.tags.join(' ')).toLowerCase().includes(q)));
  $('grid').innerHTML=list.length?list.map((p,i)=>{const c=CATS[p.cat]||CATS.fuego;return `
  <article class="card" data-id="${p.id}" style="--c1:${c.a};--c2:${c.b};animation-delay:${i*60}ms">
    <div class="top"><span>#${String(i+1).padStart(2,'0')}</span><span>${c.e} ${c.n}</span></div>
    <div class="win">${p.img?`<img src="${p.img}" alt="Captura de ${esc(p.title)}">`:`<svg class="cs" viewBox="0 0 162 60"><use href="#car"/></svg>`}</div>
    <div class="body">
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.desc)}</p>
      <div class="tags">${p.tags.map(t=>`<i>${esc(t)}</i>`).join('')}</div>
      <div><div class="mlabel"><span>Velocidad</span><span>${p.prog}%</span></div><div class="meter"><div data-w="${p.prog}"></div></div></div>
      ${p.link?`<a class="visit" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">Visitar proyecto ↗</a>`:`<button class="visit" data-a="edit">Agregar enlace</button>`}
      <div class="acts">
        <button data-a="ki">Acelerar</button>
        <button data-a="edit">Editar</button>
        <button class="del" data-a="del">Quitar</button>
      </div>
    </div>
  </article>`}).join(''):`<div class="empty"><b>🏁</b>No hay proyectos aquí. Agrega uno nuevo y arranca tu colección.</div>`;
  requestAnimationFrame(()=>document.querySelectorAll('.meter div').forEach(m=>m.style.width=m.dataset.w+'%'));
  updatePower();
}
// Clics dentro de las tarjetas (acelerar, editar, quitar)
$('grid').addEventListener('click',e=>{
  const b=e.target.closest('button[data-a]');if(!b)return;
  const card=b.closest('.card'),p=projects.find(x=>x.id==card.dataset.id),a=b.dataset.a;
  // Acelerar: suma 10% de progreso y lanza brasas
  if(a==='ki'){p.prog=Math.min(100,p.prog+10);save();card.querySelector('.meter div').style.width=p.prog+'%';card.querySelector('.mlabel span:last-child').textContent=p.prog+'%';burst(e.clientX,e.clientY,true);updatePower();toast(p.prog===100?'¡VELOCIDAD MÁXIMA!':'¡Acelerando!')}
  // Editar: abre el formulario con los datos del proyecto
  if(a==='edit')openDlg(p);
  // Quitar: pide confirmar con un segundo clic y luego borra con animación
  if(a==='del'){
    if(!b.classList.contains('sure')){b.classList.add('sure');b.textContent='¿Seguro?';setTimeout(()=>{b.classList.remove('sure');b.textContent='Quitar'},2500);return}
    card.classList.add('out');
    setTimeout(()=>{projects=projects.filter(x=>x.id!=p.id);save();render();toast('Proyecto quitado')},330);
  }
});
