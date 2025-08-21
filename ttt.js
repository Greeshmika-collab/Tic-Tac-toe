let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameOver = false;
let vsComputer = false;
let difficulty = "easy";

const winPatterns = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function startGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  isGameOver = false;

  vsComputer = document.getElementById("modeSelect").value === "computer";
  difficulty = document.getElementById("difficultySelect").value;

  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  board.forEach((_, idx) => {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.dataset.index = idx;
    cell.addEventListener("click", handleMove);
    boardDiv.appendChild(cell);
  });

  document.getElementById("status").innerText = `Player ${currentPlayer}'s turn`;
}

function handleMove(e) {
  const idx = e.target.dataset.index;
  if (board[idx] !== "" || isGameOver) return;

  makeMove(idx, currentPlayer);

  if (vsComputer && !isGameOver && currentPlayer === "O") {
    setTimeout(computerMove, 400);
  }
}

function makeMove(idx, player) {
  board[idx] = player;
  const cell = document.querySelector(`[data-index="${idx}"]`);
  cell.innerText = player;
  cell.classList.add("taken");

  if (checkWin(player)) {
    document.getElementById("status").innerText = `Player ${player} wins! 🎉`;
    isGameOver = true;
  } else if (!board.includes("")) {
    document.getElementById("status").innerText = "It's a draw! 🤝";
    isGameOver = true;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    document.getElementById("status").innerText = `Player ${currentPlayer}'s turn`;
  }
}

function checkWin(player) {
  return winPatterns.some(pattern =>
    pattern.every(idx => board[idx] === player)
  );
}

function computerMove() {
  let idx;
  if (difficulty === "easy") {
    idx = randomMove();
  } else if (difficulty === "medium") {
    idx = findBestMove("O") || randomMove();
  } else if (difficulty === "hard") {
    idx = minimax(board, "O").index;
  }
  makeMove(idx, "O");
}

function randomMove() {
  let available = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
  return available[Math.floor(Math.random() * available.length)];
}

function findBestMove(player) {
  for (let pattern of winPatterns) {
    let marks = pattern.map(i => board[i]);
    if (marks.filter(m => m === player).length === 2 && marks.includes("")) {
      return pattern[marks.indexOf("")];
    }
  }
  return null;
}

function minimax(newBoard, player) {
  const availSpots = newBoard.map((v, i) => v === "" ? i : null).filter(v => v !== null);

  if (checkWinner(newBoard, "X")) return { score: -10 };
  if (checkWinner(newBoard, "O")) return { score: 10 };
  if (availSpots.length === 0) return { score: 0 };

  const moves = [];
  for (let i of availSpots) {
    let move = {};
    move.index = i;
    newBoard[i] = player;

    if (player === "O") {
      let result = minimax(newBoard, "X");
      move.score = result.score;
    } else {
      let result = minimax(newBoard, "O");
      move.score = result.score;
    }

    newBoard[i] = "";
    moves.push(move);
  }

  let bestMove;
  if (player === "O") {
    let bestScore = -Infinity;
    for (let m of moves) {
      if (m.score > bestScore) {
        bestScore = m.score;
        bestMove = m;
      }
    }
  } else {
    let bestScore = Infinity;
    for (let m of moves) {
      if (m.score < bestScore) {
        bestScore = m.score;
        bestMove = m;
      }
    }
  }

  return bestMove;
}

function checkWinner(bd, player) {
  return winPatterns.some(pattern =>
    pattern.every(idx => bd[idx] === player)
  );
}

// Start game initially
startGame();
