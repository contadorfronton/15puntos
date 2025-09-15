let score1 = 0;
let score2 = 0;
const maxPoints = 15;
let history = [];

// Cargar historial al inicio
window.onload = function() {
  let savedHistory = localStorage.getItem("cestaHistory");
  if (savedHistory) {
    history = JSON.parse(savedHistory);
    updateHistory();
  }
}

function addPoint(player) {
  if (document.getElementById("winner").textContent !== "") return;

  if (player === 1) {
    score1++;
    document.getElementById("score1").textContent = score1;
    if (score1 >= maxPoints) {
      endGame("Jugador 1");
    }
  } else {
    score2++;
    document.getElementById("score2").textContent = score2;
    if (score2 >= maxPoints) {
      endGame("Jugador 2");
    }
  }
}

function removePoint(player) {
  if (player === 1 && score1 > 0) {
    score1--;
    document.getElementById("score1").textContent = score1;
  } else if (player === 2 && score2 > 0) {
    score2--;
    document.getElementById("score2").textContent = score2;
  }
}

function resetScores() {
  score1 = 0;
  score2 = 0;
  document.getElementById("score1").textContent = score1;
  document.getElementById("score2").textContent = score2;
  document.getElementById("winner").textContent = "";
  document.getElementById("score1").classList.remove("winner-score");
  document.getElementById("score2").classList.remove("winner-score");
}

function endGame(winner) {
  document.getElementById("winner").textContent = "🏆 " + winner + " gana la partida 🏆";

  // Cambiar color del marcador del ganador
  if (winner === "Jugador 1") {
    document.getElementById("score1").classList.add("winner-score");
  } else {
    document.getElementById("score2").classList.add("winner-score");
  }

  let now = new Date();
  let dateTime = now.toLocaleDateString() + " " + now.toLocaleTimeString();
  let firstServe = document.getElementById("firstServe").value;

  let result = `${dateTime} | ${winner} (${score1} - ${score2}) | Saque inicial: ${firstServe}`;
  history.unshift(result);
  if (history.length > 6) {
    history.pop();
  }
  localStorage.setItem("cestaHistory", JSON.stringify(history));
  updateHistory();
}

function updateHistory() {
  let historyList = document.getElementById("historyList");
  historyList.innerHTML = "";
  history.forEach(item => {
    let li = document.createElement("li");
    li.textContent = item;
    historyList.appendChild(li);
  });
}

function clearHistory() {
  if (confirm("⚠️ ¿Estás seguro de que quieres borrar todo el historial?")) {
    history = [];
    localStorage.removeItem("cestaHistory");
    updateHistory();
  }
}
