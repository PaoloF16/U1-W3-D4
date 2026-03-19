
const tablero = document.getElementById("tablero");
let numeroActual = document.getElementById("numeroActual");
let listaNumeros = document.getElementById("listaNumeros");
const btnSortear = document.getElementById("btnSortear");
const btnReiniciar = document.getElementById("btnReiniciar");

let numerosSalidos = []; // array de números sorteados

function crearTablero() {
  tablero.innerHTML = "";

  for (let i = 1; i <= 90; i++) {
    const casilla = document.createElement("div");
    casilla.className = "casilla";
    casilla.textContent = i;
    casilla.setAttribute("data-numero", i);
    tablero.appendChild(casilla);
  }
}

function sortearNumero() {
  if (numerosSalidos.length === 90) {
    alert("All the numbers have been sorted");
    return;
  }

  let numero;
  let numeroRepetido = true;

  while (numeroRepetido) {
    numero = Math.floor(Math.random() * 90) + 1;

    if (!numerosSalidos.includes(numero)) {
      numeroRepetido = false;
    }
  }

  numerosSalidos.push(numero);
  numeroActual.textContent = numero;

  actualizarTablero(numero);
  actualizarHistorial();
}

function actualizarTablero(ultimoNumero) {
  let casillas = document.querySelectorAll(".casilla");

  for (let i = 0; i < casillas.length; i++) {
    casillas[i].classList.remove("ultima");

    const numeroCasilla = parseInt(casillas[i].getAttribute("data-numero"));

    if (numerosSalidos.includes(numeroCasilla)) {
      casillas[i].classList.add("salida");
    }

    if (numeroCasilla === ultimoNumero) {
      casillas[i].classList.add("ultima");
    }
  }
}

function actualizarHistorial() {
  listaNumeros.innerHTML = "";

  for (let i = 0; i < numerosSalidos.length; i++) {
    let etiquetaNumero = document.createElement("div");
    etiquetaNumero.className = "numero-historial";
    etiquetaNumero.textContent = numerosSalidos[i];
    listaNumeros.appendChild(etiquetaNumero);
  }
}
function reiniciarJuego() {
  numerosSalidos = [];
  numeroActual.textContent = "-";
  listaNumeros.innerHTML = "";

  crearTablero();
}

btnSortear.addEventListener("click", sortearNumero);
btnReiniciar.addEventListener("click", reiniciarJuego);
crearTablero();