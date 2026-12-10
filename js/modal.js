// ===== Formulario: agregar/editar proyectos e imágenes =====
/* modal */
// Abre el formulario vacío (nuevo) o con los datos del proyecto (editar)
function openDlg(p){
  editing=p?p.id:null;
  $('dtitle').textContent=p?'Editar proyecto':'Nuevo proyecto';
  $('f-title').value=p?p.title:'';$('f-desc').value=p?p.desc:'';$('f-cat').value=p?p.cat:'fuego';
  $('f-tags').value=p?p.tags.join(', '):'';$('f-link').value=p?p.link:'';
  $('f-prog').value=p?p.prog:50;$('f-pv').textContent=$('f-prog').value;
  curImg=p&&p.img?p.img:'';showPrev();$('f-img').value='';
  $('dlg').showModal();$('f-title').focus();
}
// Agrega https:// si falta y comprueba que el enlace sea válido
function fixLink(v){v=v.trim();if(!v)return'';if(!/^https?:\/\//i.test(v))v='https://'+v;try{new URL(v);return v}catch(e){return''}}
// Muestra la vista previa de la imagen con su botón para quitarla
function showPrev(){$('prev').innerHTML=curImg?`<img src="${curImg}" alt="Vista previa"><button class="btn ghost" id="rmimg" type="button">Quitar imagen</button>`:'';const r=$('rmimg');if(r)r.onclick=()=>{curImg='';showPrev()}}
// Al elegir una imagen se reduce a 800px y se comprime en JPG para ahorrar espacio
$('f-img').addEventListener('change',e=>{
  const f=e.target.files[0];if(!f)return;
  const fr=new FileReader();
  fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,800/im.width),c=document.createElement('canvas');c.width=im.width*s;c.height=im.height*s;c.getContext('2d').drawImage(im,0,0,c.width,c.height);curImg=c.toDataURL('image/jpeg',.75);showPrev()};im.onerror=()=>toast('No pude leer esa imagen');im.src=fr.result};
  fr.readAsDataURL(f);
});
// Muestra el porcentaje del control deslizante
$('f-prog').addEventListener('input',e=>$('f-pv').textContent=e.target.value);
// Botones que abren el formulario
$('add').onclick=$('heroAdd').onclick=()=>openDlg(null);
$('cancel').onclick=()=>$('dlg').close();
// Guardar: valida el título y crea o actualiza el proyecto
$('save').onclick=()=>{
  const title=$('f-title').value.trim();
  if(!title){$('f-title').focus();$('f-title').style.borderColor='var(--red)';toast('Escribe un título');return}
  $('f-title').style.borderColor='';
  const d={title,desc:$('f-desc').value.trim()||'Sin descripción todavía.',cat:$('f-cat').value,
    tags:$('f-tags').value.split(',').map(s=>s.trim()).filter(Boolean),link:fixLink($('f-link').value),img:curImg,prog:+$('f-prog').value};
  if(editing){Object.assign(projects.find(p=>p.id===editing),d);toast('Proyecto actualizado')}
  else{projects.unshift({id:Date.now(),...d});toast('¡Proyecto agregado!')}
  save();$('dlg').close();render();
  $('proyectos').scrollIntoView({behavior:'smooth'});
};
// Restaurar los proyectos de ejemplo
$('reset').onclick=()=>{projects=clone(SAMPLE);filter='todos';save();render();toast('Ejemplos restaurados')};
