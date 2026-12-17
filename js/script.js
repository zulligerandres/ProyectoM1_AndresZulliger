// 1. Elementos de la página
const cantidad = document.getElementById('cantidad');
const formato = document.getElementById('formato');
const botonGenerar = document.getElementById('boton-generar');
const paleta = document.getElementById('paleta');
const mensaje = document.getElementById('mensaje');

// 2. Caracteres posibles de un color HEX
const caracteres = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];

// 3. Número entero al azar entre min y max (fórmula de la L4)
function numeroAleatorio(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 4. Color HEX: sorteamos 6 caracteres
function generarHex() {
  let color = '#';
  for (let i = 0; i < 6; i++) {
    const indice = numeroAleatorio(0, caracteres.length - 1);
    color = color + caracteres[indice];
  }
  return color;
}

// 4b. Color HSL: matiz 0-359, saturación 40-100 %, luz 25-75 %
function generarHsl() {
  const matiz = numeroAleatorio(0, 359);
  const saturacion = numeroAleatorio(40, 100);
  const luz = numeroAleatorio(25, 75);
  return 'hsl(' + matiz + ', ' + saturacion + '%, ' + luz + '%)';
}

// 5. Arma la lista de colores (solo datos, no toca la página)
function generarColores(total, tipo) {
  const colores = [];
  for (let i = 0; i < total; i++) {
    const color = tipo === 'hsl' ? generarHsl() : generarHex();
    colores.push(color);
  }
  return colores;
}

// 6. Crea la tarjeta de un color (muestra + código)
function crearTarjeta(color) {
  const tarjeta = document.createElement('li');
  tarjeta.classList.add('tarjeta');

  const muestra = document.createElement('div');
  muestra.classList.add('muestra');
  muestra.style.backgroundColor = color;

  const codigo = document.createElement('p');
  codigo.classList.add('codigo');
  codigo.textContent = color;

  tarjeta.appendChild(muestra);
  tarjeta.appendChild(codigo);
  return tarjeta;
}

// 7. Muestra los colores en pantalla
function mostrarPaleta(colores) {
  paleta.textContent = '';
  colores.forEach(function (color) {
    paleta.appendChild(crearTarjeta(color));
  });
}

// 8. Mensaje de feedback que desaparece solo a los 2 segundos
function mostrarMensaje(texto) {
  mensaje.textContent = texto;
  mensaje.classList.add('visible');
  setTimeout(function () {
    mensaje.classList.remove('visible');
  }, 2000);
}

// 9. Lo que pasa al hacer clic en el botón
function generarPaleta() {
  const total = Number(cantidad.value); // el value del select es texto: lo pasamos a número
  const colores = generarColores(total, formato.value);
  mostrarPaleta(colores);
  mostrarMensaje('¡Listo! Paleta de ' + total + ' colores generada.');
}

botonGenerar.addEventListener('click', generarPaleta);

// 10. También se regenera al cambiar la cantidad o el formato (evento change, L5)
cantidad.addEventListener('change', generarPaleta);
formato.addEventListener('change', generarPaleta);

// 11. La página arranca con una paleta ya generada
generarPaleta();