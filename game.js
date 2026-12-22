const WINNING_COMBINATIONS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function createInitialState(scores = { X: 0, O: 0, draws: 0 }) {
  return {
    board: Array(9).fill(null),
    currentPlayer: "X",
    winner: null,
    winningLine: [],
    isDraw: false,
    scores: {
      X: scores.X,
      O: scores.O,
      draws: scores.draws,
    },
  };
}

function getWinner(board) {
  for (const line of WINNING_COMBINATIONS) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { player: board[a], line };
    }
  }
  return null;
}

function isDraw(board) {
  return !getWinner(board) && board.every((cell) => cell !== null);
}

function makeMove(state, index) {
  if (
    !Number.isInteger(index) ||
    index < 0 ||
    index > 8 ||
    state.board[index] !== null ||
    state.winner !== null ||
    state.isDraw
  ) {
    return state;
  }

  const nextBoard = [...state.board];
  nextBoard[index] = state.currentPlayer;

  const result = getWinner(nextBoard);
  const nextScores = { ...state.scores };

  if (result) {
    nextScores[result.player] += 1;
    return {
      ...state,
      board: nextBoard,
      winner: result.player,
      winningLine: result.line,
      isDraw: false,
      scores: nextScores,
    };
  }

  if (isDraw(nextBoard)) {
    nextScores.draws += 1;
    return {
      ...state,
      board: nextBoard,
      winner: null,
      winningLine: [],
      isDraw: true,
      scores: nextScores,
    };
  }

  return {
    ...state,
    board: nextBoard,
    currentPlayer: state.currentPlayer === "X" ? "O" : "X",
  };
}

function resetBoard(state) {
  return createInitialState(state.scores);
}

function resetAll() {
  return createInitialState();
}

const TicTacToe = {
  WINNING_COMBINATIONS,
  createInitialState,
  getWinner,
  isDraw,
  makeMove,
  resetBoard,
  resetAll,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = TicTacToe;
} else {
  window.TicTacToe = TicTacToe;
}
