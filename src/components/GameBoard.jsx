export default function GameBoard({ onSelectSquare, board }) {
    return <ol id="game-board">
        {board.map((row, rowIndex) => 
            <li key={rowIndex}> 
                <ol>
                    {row.map((playerSymbol, colIndex) =>{
                        let className;

                        if(playerSymbol === 'X') {
                            className = 'boy';
                        }else if(playerSymbol === 'O') {
                            className = 'girl';
                        }

                        return <li key={colIndex}>
                            <button 
                            className={className} 
                            onClick={() => onSelectSquare(rowIndex, colIndex)} 
                            disabled={playerSymbol !== null}>
                            </button>
                        </li>
                    } 
                    )}
                </ol>
            </li>
        )}
    </ol>
}