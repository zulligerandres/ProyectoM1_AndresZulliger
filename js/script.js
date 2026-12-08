// 1. Elementos de la página
const cantidad = document.getElementById('cantidad');
const botonGenerar = document.getElementById('boton-generar');
const paleta = document.getElementById('paleta');

// Prueba: si ves esto en la consola (F12), el JS está bien conectado
console.log('JS conectado:', cantidad, botonGenerar, paleta);

// 2. Escuchar el clic del botón
botonGenerar.addEventListener('click', () => {
  console.log('Click! Cantidad elegida:', cantidad.value);
});
