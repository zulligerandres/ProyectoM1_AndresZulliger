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

// Prueba: recargá la página varias veces y mirá la consola
console.log('Color de prueba:', generarHex());
