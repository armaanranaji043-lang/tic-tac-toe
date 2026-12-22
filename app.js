const { createInitialState, makeMove, resetBoard, resetAll } = window.TicTacToe;

let state = createInitialState();

const cells = Array.from(document.querySelectorAll(".cell"));
const statusEl = document.getElementById("status");
const scoreXEl = document.getElementById("score-x");
const scoreOEl = document.getElementById("score-o");
const scoreDrawsEl = document.getElementById("score-draws");
const restartBtn = document.getElementById("restart-btn");
const resetBtn = document.getElementById("reset-btn");

function render() {
  cells.forEach((cell, index) => {
    const value = state.board[index];
    cell.textContent = value ?? "";
    cell.classList.toggle("x", value === "X");
    cell.classList.toggle("o", value === "O");
    cell.classList.toggle("winner", state.winningLine.includes(index));
    cell.disabled = Boolean(value || state.winner || state.isDraw);
  });

  scoreXEl.textContent = state.scores.X;
  scoreOEl.textContent = state.scores.O;
  scoreDrawsEl.textContent = state.scores.draws;

  statusEl.classList.remove("win", "draw");
  if (state.winner) {
    statusEl.textContent = `Player ${state.winner} wins!`;
    statusEl.classList.add("win");
  } else if (state.isDraw) {
    statusEl.textContent = "It's a draw!";
    statusEl.classList.add("draw");
  } else {
    statusEl.textContent = `Player ${state.currentPlayer}'s turn`;
  }
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = Number(cell.dataset.index);
    const nextState = makeMove(state, index);
    if (nextState !== state) {
      state = nextState;
      render();
    }
  });
});

restartBtn.addEventListener("click", () => {
  state = resetBoard(state);
  render();
});

resetBtn.addEventListener("click", () => {
  state = resetAll();
  render();
});

render();
