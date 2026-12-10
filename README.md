# Portafolio Hot Wheels

Portafolio interactivo para mostrar tus proyectos en tarjetas.

## Abrir en Visual Studio Code
1. Archivo > Abrir carpeta > `portafolio-hotwheels`
2. Instala la extensión **Live Server**
3. Clic derecho en `index.html` > *Open with Live Server*
(También funciona abriendo `index.html` directo en el navegador.)

## Estructura
```
portafolio-hotwheels/
├── index.html            -> entrada (redirige a html/index.html)
├── html/
│   └── index.html        -> página principal
├── css/
│   ├── base.css          -> colores (variables), reset y botones
│   ├── hero.css          -> portada: pista, llamas, título, cintas
│   ├── list.css          -> barra de título, filtros y búsqueda
│   ├── cards.css         -> tarjetas de proyectos
│   └── modal.css         -> formulario y avisos
├── js/
│   ├── data.js           -> colores de tarjetas y proyectos de ejemplo
│   ├── utils.js          -> funciones de ayuda y avisos
│   ├── storage.js        -> guardar/cargar en el navegador
│   ├── projects.js       -> pintar tarjetas, filtros, acelerar, quitar
│   ├── modal.js          -> agregar/editar proyectos e imágenes
│   ├── hero.js           -> animaciones de la portada
│   └── main.js           -> arranque
└── assets/
    ├── images/           -> tus capturas y logos
    └── icons/            -> favicon
```
El orden de los `<script>` en `html/index.html` importa: no lo cambies.

## Dónde modificar
- Proyectos de ejemplo: `js/data.js` (`SAMPLE`)
- Colores de las tarjetas: `js/data.js` (`CATS`)
- Colores generales: `css/base.css` (`:root`)
- Título y frase de la portada: clic sobre ellos en la página

## Notas
- Tus proyectos se guardan en el navegador (localStorage), no en archivos.
- Las fuentes se cargan de Google Fonts: necesitas internet.
# PORTAFOLIO
