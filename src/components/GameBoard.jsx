export default function GameBoard({ onSelectSquare, board, players }) {
    return <ol id="game-board">
        {board.map((row, rowIndex) => 
            <li key={rowIndex}> 
                <ol>
                    {row.map((playerSymbol, colIndex) =>{
                        
                        let className = playerSymbol ? players[playerSymbol].avatar.split("-")[0] : ''; 
                        // pega apenas 'boy' ou 'girl' do nome do arquivo do avatar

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