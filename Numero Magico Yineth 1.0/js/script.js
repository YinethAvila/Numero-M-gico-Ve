let numeroMagico, tiempo, intervalo;

function startGame() {
  document.getElementById("intro").style.display = "none";
  document.getElementById("game").style.display = "block";

  // Generar número aleatorio
  numeroMagico = Math.floor(Math.random() * 100) +1;
  tiempo = 50;
  updateTimer();

  // Contador regresivo
  intervalo = setInterval(() => {
    tiempo--;
    updateTimer();
    if (tiempo === 20) showAlert("⚡ ¡El tiempo se acaba! Como diría Dumbledore, usa tu ingenio.");
    if (tiempo === 10) showAlert("🕰️ ¡Últimos segundos! Harry nunca se rindió, ¡tú tampoco!");
    if (tiempo <= 0) {
      clearInterval(intervalo);
      endGame(false);
    }
  }, 1000);

  // Permitir tecla Enter
  document.getElementById("guessInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") checkGuess();
  });
}

function updateTimer() {
  document.getElementById("timer").innerText = "Tiempo: " + tiempo + "s";
}

function checkGuess() {
  let guess = document.getElementById("guessInput").value;

  // Validación: solo enteros
  if (!/^\d+$/.test(guess)) {
    document.getElementById("message").innerText = "Solo se permiten números enteros.";
    return;
  }

  guess = parseInt(guess);

  if (guess === numeroMagico) {
    clearInterval(intervalo);
    endGame(true);
  } else if (guess < numeroMagico) {
    document.getElementById("message").innerText = "El número es más grande.";
  } else {
    document.getElementById("message").innerText = "El número es más pequeño.";
  }
}

function endGame(win) {
  if (win) {
    showAlert("✨ ¡Felicitaciones, Mago! Adivinaste el Número Mágico.");
  } else {
    showAlert("💀 Se Nota Que No Tienes Magia, ¡Fallaste Muggle! El número era " + numeroMagico);
  }
}

function showAlert(msg) {
  let div = document.createElement("div");
  div.className = "alerta";
  div.innerText = msg;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 4000);
}
