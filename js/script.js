// 1. Elementos de la página
const cantidad = document.getElementById('cantidad');
const botonGenerar = document.getElementById('boton-generar');
const paleta = document.getElementById('paleta');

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

// 5. Arma la lista de colores (solo datos, no toca la página)
function generarColores(total) {
  const colores = [];
  for (let i = 0; i < total; i++) {
    colores.push(generarHex());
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

// 8. Lo que pasa al hacer clic en el botón
function generarPaleta() {
  const total = Number(cantidad.value); // el value del select es texto: lo pasamos a número
  const colores = generarColores(total);
  mostrarPaleta(colores);
}

botonGenerar.addEventListener('click', generarPaleta);
