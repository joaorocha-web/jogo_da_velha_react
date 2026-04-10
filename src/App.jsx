import { useState } from 'react';

import Player from "./components/Player";
import GameBoard from "./components/GameBoard";
import Log from './components/Log';
import GameOver from './components/GameOver';
import { WINNING_COMBINATIONS } from './winning-combinations'; 
import ScoreBoard from './components/ScoreBoard';

const INITIAL_PLAYERS = {
  X: {
    name: 'João Victor',
    avatar: 'boy-sticker.png',
    comemoratingAvatar: 'boy-celebrating.png'
  },
  O: {
    name: 'Beatriz',
    avatar: 'girl-sticker.png',
    comemoratingAvatar: 'girl-celebrating.png'
  }
};

const INITIAL_GAME_BOARD = [
    [null, null, null], 
    [null, null, null], 
    [null, null, null]
];

function derivesActivePlayer(gameTurns) {
  let activePlayer = 'X';

  if (gameTurns.length > 0 && gameTurns[0].player === activePlayer) {
    activePlayer =  'O';
  }

  return activePlayer;
}

function deriveGameBoard(gameTurns){
  let gameBoard = [...INITIAL_GAME_BOARD.map(array => [...array])];

  for (const turn of gameTurns) {
      const {square, player} = turn;
      const {row, col} = square;

      gameBoard[row][col] = player;
  }

  return gameBoard;
}

function deriveWinner(gameBoard, players) {
  let winner;

  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

    if(firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
      winner = {
        name:players[firstSquareSymbol].name,
        avatar: players[firstSquareSymbol].comemoratingAvatar,
        symbol: firstSquareSymbol
      };
    }
  }

  return winner;
}

function App() {
  const[players, setPlayers] = useState(INITIAL_PLAYERS);
  const [gameTurns, setGameTurns] = useState([]);
  const [score, setScore] = useState({
    X: 0,
    O: 0
  });
  const activePlayer = derivesActivePlayer(gameTurns);
  const gameBoard = deriveGameBoard(gameTurns);
  const winner = deriveWinner(gameBoard, players);
  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSquare(row, col) {
    setGameTurns(prevTurns => {
      const currentPlayer = derivesActivePlayer(prevTurns);

      const updatedTurns = [{
        square: {
          row: row,
          col: col
        },
        player: currentPlayer
      }, ...prevTurns];

      return updatedTurns;
    })
  }

  function handleSwitchOrder() {
    if(gameTurns.length > 0) return;
    setPlayers(prev => ({
      X: prev.O,
      O: prev.X
    }));

    setScore(prev => ({
      X: prev.O,
      O: prev.X
    }));
  }

  function handleRestart(restartScore = false) {
    setGameTurns([]);
    
    if(restartScore === true) {
      setScore({
        X: 0,
        O: 0
      });
    }

    setScore(prevScore => {
      let updatedScore = {...prevScore};

      if(winner) {
        updatedScore[winner.symbol] += 1;
      }

      return updatedScore;
    });
  }

 function handlePlayerNameChange(symbol, newName) {
  setPlayers(prevPlayers => {
    return {
      ...prevPlayers,
      [symbol]: {
        ...prevPlayers[symbol], 
        name: newName           
      }
    };
  });
}

  return <main>
    <div id="game-container">
      <ol id="players" className='highlight-player'>
        <Player 
        player={players.X} 
        symbol='X'
        isActive={activePlayer === 'X'} 
        onChangeName={handlePlayerNameChange}/>

        <span onClick={handleSwitchOrder}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960"><path d="m320-160-56-57 103-103H80v-80h287L264-503l56-57 200 200-200 200Zm320-240L440-600l200-200 56 57-103 103h287v80H593l103 103-56 57Z" /></svg>
        </span>

        <Player 
        player={players.O}
        symbol='O'
        isActive={activePlayer === 'O'}
        onChangeName={handlePlayerNameChange}/>
      </ol>
      {(winner || hasDraw) && <GameOver winner={winner ? winner : undefined} onRestart={handleRestart}/>}
      <GameBoard onSelectSquare={handleSelectSquare} board={gameBoard} players={players}/>
      <ScoreBoard players={players} score={score}/>
      <button id='restart-button' onClick={() => handleRestart(true)}>Reiniciar</button>
    </div>
    {/* <Log turns={gameTurns}/> */}
  </main>
}

export default App
