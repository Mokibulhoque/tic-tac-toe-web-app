const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status-text");
const resetBtn = document.getElementById("reset-btn");
const clearScoreBtn = document.getElementById("clear-score-btn");

const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawsEl = document.getElementById("score-draws");

let board = Array(9).fill(null);
let currentPlayer = "X";
let isGameActive = true;

let scoreX = 0;
let scoreO = 0;
let scoreDraws = 0;

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function handleCellClick(e) {
  const cell = e.target;
  const index = cell.getAttribute("data-index");

  if (!isGameActive || board[index]) {
    return; // already filled or game over
  }

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  const winCombo = checkWin();
  if (winCombo) {
    endGame(false, winCombo);
  } else if (board.every((v) => v !== null)) {
    endGame(true);
  } else {
    switchPlayer();
  }
}

function switchPlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  for (const combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

function endGame(isDraw, winCombo = null) {
  isGameActive = false;

  if (isDraw) {
    statusText.textContent = "It's a draw!";
    scoreDraws++;
  } else {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    if (currentPlayer === "X") scoreX++;
    else scoreO++;

    // highlight winning cells
    winCombo.forEach((idx) => {
      cells[idx].classList.add("winning");
    });
  }

  updateScoreDisplay();
}

function updateScoreDisplay() {
  scoreXEl.textContent = `X: ${scoreX}`;
  scoreOEl.textContent = `O: ${scoreO}`;
  scoreDrawsEl.textContent = `Draws: ${scoreDraws}`;
}

function resetBoard() {
  board = Array(9).fill(null);
  isGameActive = true;
  currentPlayer = "X";
  statusText.textContent = "Player X's turn";

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winning");
  });
}

function clearScore() {
  scoreX = 0;
  scoreO = 0;
  scoreDraws = 0;
  updateScoreDisplay();
  resetBoard();
}

// listeners
cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetBoard);
clearScoreBtn.addEventListener("click", clearScore);

// initial score display
updateScoreDisplay();
