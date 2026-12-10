// ===== Datos: colores de tarjetas, proyectos de ejemplo y clave de guardado =====
// Estilos de tarjeta: a = color principal, b = color oscuro, e = emoji.
// Agrega más aquí y luego añádelos al <select id="f-cat"> en html/index.html
const CATS={
  fuego:{n:'Fuego',e:'🔥',a:'#ff5500',b:'#8a1500'},
  turbo:{n:'Turbo',e:'🏁',a:'#2f86ff',b:'#06257a'},
  neon:{n:'Neón',e:'⚡',a:'#1aff7a',b:'#05602f'}
};
// Nombres antiguos de categoría a los nuevos (compatibilidad con datos ya guardados)
const ALIAS={goku:'fuego',auto:'turbo',gol:'neon'};
// Proyectos de ejemplo. Campos: id, title, desc, cat, tags, link, prog (0-100) e img (opcional)
const SAMPLE=[
  {id:1,title:'Pista de Pruebas',desc:'Panel web que mide el rendimiento de tus sitios en tiempo real, vuelta por vuelta.',cat:'fuego',tags:['React','Charts'],link:'',prog:85},
  {id:2,title:'Garage Virtual',desc:'Catálogo interactivo de autos con filtros, comparador y detalles técnicos.',cat:'turbo',tags:['JavaScript','API'],link:'',prog:70},
  {id:3,title:'Liga de Carreras',desc:'App para organizar campeonatos: pilotos, tabla de posiciones y mejores tiempos.',cat:'neon',tags:['Node','MongoDB'],link:'',prog:55},
  {id:4,title:'Looping Game',desc:'Juego de pistas con loops y saltos, con física y niveles desbloqueables.',cat:'fuego',tags:['Canvas','Game'],link:'',prog:40}
];
// Clave con la que se guardan los proyectos en el navegador; cámbiala para empezar de cero
const KEY='portafolio-hotwheels-v1';
