import { useState } from "react"
import Player from "./components/Player"
import GameBourd from "./components/GameBourd"
import Log from "./components/Log"
import { WINNING_COMBINATIONS } from "./winning-combinations"
import GameOver from "./components/GameOver"

const initialGameBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null]
];

function App() {
  const [activePlayer, setActivePlayer] = useState("X");
  const [gameTurn, setGameTurn] = useState([]);

  // اشتقاق لوحة اللعب
  const gameBoard = initialGameBoard.map(row => [...row]);

  for (const turn of gameTurn) {
    const { square, player } = turn;
    gameBoard[square.row][square.col] = player;
  }

  // حساب الفائز
  let winner = null;
  for (const combination of WINNING_COMBINATIONS) {
    const [a, b, c] = combination;
    const first = gameBoard[a.row][a.column];
    const second = gameBoard[b.row][b.column];
    const third = gameBoard[c.row][c.column];

    if (first && first === second && second === third) {
      winner = first;
    }
  }

  const isDraw = !winner && gameTurn.length === 9;

  function handleSelectSquare(rowIndex, colIndex) {
    if (gameBoard[rowIndex][colIndex] || winner) return;

    setGameTurn(prevTurn => [
      ...prevTurn,
      { square: { row: rowIndex, col: colIndex }, player: activePlayer }
    ]);

    setActivePlayer(prev => (prev === "X" ? "O" : "X"));
  }

  function handleRestart() {
    setGameTurn([]);
    setActivePlayer("X");
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player name="Player 1" sympol="X" isActive={activePlayer === "X"} />
          <Player name="Player 2" sympol="O" isActive={activePlayer === "O"} />
        </ol>

        {(winner || isDraw) && (
          <GameOver winner={winner} onRestart={handleRestart} />
        )}

        <GameBourd onSelectSquare={handleSelectSquare} board={gameBoard} />
      </div>
      <Log turns={gameTurn} />
    </main>
  );
}

export default App;
