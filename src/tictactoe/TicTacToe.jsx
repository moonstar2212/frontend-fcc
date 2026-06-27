import { useState } from "react";

const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2], // Horizontal
    [3, 4, 5], // Horizontal
    [6, 7, 8], // Horizontal
    [0, 3, 6], // Vertical
    [1, 4, 7], // Vertical
    [2, 5, 8], // Vertical
    [0, 4, 8], // Diagonal
    [2, 4, 6], // Diagonal
  ];

  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }

  if (squares.every((square) => square !== "")) {
    return "Draw";
  }

  return null;
};

export const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(""));
  const [isXNext, setIsXNext] = useState(true);

  const gameWinner = calculateWinner(board);

  const handleClick = (index) => {
    if (board[index] !== "" || gameWinner) {
      return;
    }

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "0";
    setBoard(newBoard);
    setIsXNext(!isXNext);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(""));
    setIsXNext(true);
  };

  let status;
  if (gameWinner === "Draw") {
    status = "Game is a Draw!";
  } else if (gameWinner) {
    status = `Winner: ${gameWinner}`;
  } else {
    status = `Next Player: ${isXNext ? "X" : "O"}`;
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-sm text-center">
        <div className="text-lg font-semibold text-sky-400 mb-6 tracking-wider uppercase">
          {status}
        </div>

        <div className="grid grid-cols-3 gap-2.5 bg-slate-700 p-2.5 rounded-xl mb-6">
          {board.map((value, index) => (
            <button
              key={index}
              className="bg-slate-900 h-24 rounded-lg text-3xl font-extrabold text-white hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 transition-colors"
              onClick={() => handleClick(index)}
            >
              {value}
            </button>
          ))}
        </div>

        <button
          id="reset"
          className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold p-3.5 rounded-lg transition-colors uppercase"
          onClick={handleReset}
        >
          Reset Game
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;
