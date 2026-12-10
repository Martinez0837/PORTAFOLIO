// ===== Estado y guardado en el navegador (localStorage) =====
// Copia profunda de un objeto (para no modificar los ejemplos originales)
const clone=o=>JSON.parse(JSON.stringify(o));
// Normaliza un proyecto: categoría válida y tags siempre como lista
const norm=p=>({...p,cat:ALIAS[p.cat]||p.cat||'fuego',tags:p.tags||[]});
// Lee los proyectos guardados; si no hay ninguno, usa los de ejemplo
function load(){try{const r=localStorage.getItem(KEY);if(r)return JSON.parse(r).map(norm)}catch(e){}return clone(SAMPLE)}
// Estado global: proyectos, filtro activo, id en edición, texto buscado e imagen actual
let projects=load(),filter='todos',editing=null,q='',curImg='';
// Guarda en el navegador y avisa si se llena el espacio
function save(){try{localStorage.setItem(KEY,JSON.stringify(projects))}catch(e){toast('Espacio lleno: usa imágenes más pequeñas')}}
