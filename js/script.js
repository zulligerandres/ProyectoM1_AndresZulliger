// 1. Elementos de la página
const cantidad = document.getElementById('cantidad');
const formato = document.getElementById('formato');
const botonGenerar = document.getElementById('boton-generar');
const paleta = document.getElementById('paleta');
const mensaje = document.getElementById('mensaje');
const botonGuardar = document.getElementById('boton-guardar');
const listaGuardadas = document.getElementById('guardadas');

// Estado: la paleta que se ve ahora en pantalla
let paletaActual = [];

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

// 5. Arma la lista de colores. Los colores bloqueados se mantienen.
//    Cada color es un objeto: { color: '#A3F09C', bloqueado: false }
function generarColores(total, tipo) {
  const colores = [];
  for (let i = 0; i < total; i++) {
    const anterior = paletaActual[i];
    if (anterior && anterior.bloqueado) {
      colores.push(anterior);
    } else {
      const color = tipo === 'hsl' ? generarHsl() : generarHex();
      colores.push({ color: color, bloqueado: false });
    }
  }
  return colores;
}

// 6. Crea la tarjeta de un color (muestra + código + candado)
function crearTarjeta(item) {
  const tarjeta = document.createElement('li');
  tarjeta.classList.add('tarjeta');
  if (item.bloqueado) {
    tarjeta.classList.add('bloqueada');
  }

  const muestra = document.createElement('div');
  muestra.classList.add('muestra');
  muestra.style.backgroundColor = item.color;

  const codigo = document.createElement('button');
  codigo.classList.add('codigo');
  codigo.type = 'button';
  codigo.textContent = item.color;
  codigo.title = 'Copiar código';
  codigo.setAttribute('aria-label', 'Copiar ' + item.color);
  codigo.addEventListener('click', function () {
    navigator.clipboard.writeText(item.color);
    mostrarMensaje('Copiaste ' + item.color);
  });

  const botonBloqueo = document.createElement('button');
  botonBloqueo.classList.add('boton-bloqueo');
  botonBloqueo.type = 'button';
  actualizarBotonBloqueo(botonBloqueo, item.bloqueado);
  botonBloqueo.addEventListener('click', function () {
    item.bloqueado = !item.bloqueado;
    tarjeta.classList.toggle('bloqueada');
    actualizarBotonBloqueo(botonBloqueo, item.bloqueado);
  });

  tarjeta.appendChild(muestra);
  tarjeta.appendChild(codigo);
  tarjeta.appendChild(botonBloqueo);
  return tarjeta;
}

// 6b. Cambia el texto y el estado del botón de candado
function actualizarBotonBloqueo(boton, bloqueado) {
  boton.textContent = bloqueado ? '🔒 Bloqueado' : '🔓 Bloquear';
  boton.setAttribute('aria-pressed', bloqueado);
}

// 7. Muestra los colores en pantalla y recuerda cuál es la paleta actual
function mostrarPaleta(colores) {
  paletaActual = colores;
  paleta.textContent = '';
  colores.forEach(function (item) {
    paleta.appendChild(crearTarjeta(item));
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

// 12. Paletas guardadas en el navegador (localStorage)
function leerGuardadas() {
  const texto = localStorage.getItem('paletas');
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

function mostrarGuardadas() {
  listaGuardadas.textContent = '';
  leerGuardadas().forEach(function (colores) {
    const fila = document.createElement('li');
    fila.classList.add('guardada');
    colores.forEach(function (color) {
      const cuadradito = document.createElement('span');
      cuadradito.classList.add('mini-muestra');
      cuadradito.style.backgroundColor = color;
      cuadradito.title = color;
      cuadradito.setAttribute('role', 'img');
      cuadradito.setAttribute('aria-label', color);
      fila.appendChild(cuadradito);
    });
    listaGuardadas.appendChild(fila);
  });
}

function guardarPaleta() {
  const guardadas = leerGuardadas();
  const colores = [];
  paletaActual.forEach(function (item) {
    colores.push(item.color);
  });
  guardadas.push(colores);
  localStorage.setItem('paletas', JSON.stringify(guardadas));
  mostrarGuardadas();
  mostrarMensaje('Paleta guardada.');
}

botonGuardar.addEventListener('click', guardarPaleta);
mostrarGuardadas();