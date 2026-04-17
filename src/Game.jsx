import React, { useState } from "react";

const Game = () => {
  const winner_lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  const [cells, setCells] = useState(["", "", "", "", "", "", "", "", ""]);
  const [gamer, setGamer] = useState("X");
  const [message, setMessage] = useState("Next Player: X");
  function onGameMove(i) {
    if (cells[i]) return;

    const newCells = cells.map((cell, index) => (index === i ? gamer : cell));

    setCells(newCells);

    for (let [a, b, c] of winner_lines) {
      if (
        newCells[a] &&
        newCells[a] === newCells[b] &&
        newCells[a] === newCells[c]
      ) {
        setMessage(`Winner: ${newCells[a]}`);
        setGamer("");
        return;
      }
    }

    const nextPlayer = gamer === "X" ? "O" : "X";
    setGamer(nextPlayer);
    setMessage(`Next Player: ${nextPlayer}`);
  }
  function onReset() {
    setCells(["", "", "", "", "", "", "", "", ""]);
  }
  return (
    <div className="game">
      <h2>{message}</h2>
      <ul className="game__board">
        {cells.map((cell, index) => (
          <li
            className="game__cell"
            key={index}
            onClick={() => onGameMove(index)}
          >
            <h2>{cell}</h2>
          </li>
        ))}
      </ul>
      <button onClick={onReset}>Сброс игры</button>
    </div>
  );
};

export default Game;
