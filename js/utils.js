// ===== Utilidades: selector, escape de texto, avisos =====
// Atajo para document.getElementById
const $=id=>document.getElementById(id);
// Escapa HTML para que el texto del usuario no pueda inyectar código
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Muestra un aviso breve (2 segundos) abajo de la pantalla
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2000)}
