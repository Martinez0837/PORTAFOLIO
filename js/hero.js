// ===== Portada: líneas, llamas, brasas, turbo, rueda y textos editables =====
/* portada */
// Crea 24 líneas de velocidad con tamaño y tiempo al azar
$('lines').innerHTML=Array.from({length:24},()=>`<i class="sl" style="top:${Math.random()*85}%;width:${160+Math.random()*340}px;animation-duration:${.5+Math.random()*1.2}s;animation-delay:${-Math.random()*2}s"></i>`).join('');
// Genera llamas SVG: n = cantidad, hMin/hVar = altura, H = alto del lienzo, cls = capa
const flames=(n,hMin,hVar,H,cls)=>Array.from({length:n},(_,i)=>{const h=hMin+Math.random()*hVar;return `<use href="#fl" class="f ${cls}" x="${i*(1200/n)-30}" y="${H-h}" width="${1200/n*2.1}" height="${h}" style="animation-delay:${-Math.random()}s"/>`}).join('');
// Llamas de atrás (grandes) y de adelante (pequeñas)
$('flamesB').innerHTML=flames(26,150,110,270,'fb');
$('flamesF').innerHTML=flames(34,70,70,150,'');
// Texto de la banda naranja: cámbialo aquí
$('mq').innerHTML=('<span>TURBO ★ FUEGO ★ VELOCIDAD ★ PROYECTOS ★ SIN FRENOS ★ </span>').repeat(8);
// Si la persona prefiere menos movimiento, se pausa la animación de los autos
if(matchMedia('(prefers-reduced-motion:reduce)').matches)document.querySelector('.track').pauseAnimations();

// BRASAS: sistema de partículas dibujado en un canvas
const cv=$('aura'),cx=cv.getContext('2d');let W,H,parts=[];
// Ajusta el canvas al tamaño de la portada
function size(){W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight}
size();addEventListener('resize',size);
// Crea una brasa (b = true para una explosión más fuerte)
function spawn(x,y,b){parts.push({x,y,vx:(Math.random()-.5)*(b?11:2),vy:-(Math.random()*(b?9:4)+1.5),r:Math.random()*4.5+1.5,l:1,h:Math.random()*45+8})}
// Bucle de animación: mueve y dibuja las brasas en cada cuadro
(function loop(){
  cx.clearRect(0,0,W,H);
  for(let i=0;i<2;i++)if(Math.random()<.8)spawn(W*Math.random(),H*.97);
  parts=parts.filter(p=>p.l>0);
  for(const p of parts){p.x+=p.vx;p.y+=p.vy;p.l-=.014;cx.globalAlpha=Math.max(0,p.l);cx.fillStyle=`hsl(${p.h},100%,60%)`;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill()}
  requestAnimationFrame(loop);
})();
// Explosión de brasas en la posición indicada
function burst(x,y,big){const r=cv.getBoundingClientRect(),px=x-r.left,py=y-r.top;if(py<0||py>H)return;for(let i=0;i<(big?40:25);i++)spawn(px,py,true)}
// Brasas que siguen al mouse
document.addEventListener('mousemove',e=>{if(Math.random()<.35)burst(e.clientX,e.clientY)});
// Botón ¡Turbo!: sacudida, destello blanco y lluvia de brasas
$('turbo').onclick=()=>{const h=$('hero'),f=$('flash');h.classList.remove('nitro');f.classList.remove('go');void h.offsetWidth;h.classList.add('nitro');f.classList.add('go');for(let i=0;i<140;i++)spawn(W*Math.random(),H*.95,true);toast('¡TURBOOO!');setTimeout(()=>h.classList.remove('nitro'),1200)};
// Rueda: cuenta cuántas veces la giras
let vueltas=0;
$('wheel').onclick=e=>{vueltas++;burst(e.clientX,e.clientY,true);toast(vueltas%5===0?'¡DERRAPE! ('+vueltas+' giros)':'Giros: '+vueltas)};

// Título y frase editables: se guardan al salir del campo y Enter confirma
const HK='portafolio-hotwheels-hero';let H0={};try{H0=JSON.parse(localStorage.getItem(HK))||{}}catch(e){}
['ttl','sub'].forEach(id=>{const el=$(id);if(H0[id])el.textContent=H0[id];el.addEventListener('blur',()=>{H0[id]=el.textContent.trim()||el.dataset.d;el.textContent=H0[id];try{localStorage.setItem(HK,JSON.stringify(H0))}catch(e){}});el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();el.blur()}})});

