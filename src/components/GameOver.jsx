export default function GameOver({winner, onRestart}){
    let imageSrc;
   
    if(winner && winner.symbol === 'X') {
        imageSrc = 'boy-celebrating.png';
    } else if(winner && winner.symbol === 'O') {
        imageSrc = 'girl-celebrating.png';
    }
    return <div id="game-over">
        <h2>Game Over!</h2>
        {winner && <p>{winner.name} Ganhou!</p>}
        {!winner && <p>Empatou...</p>}
        <img src={imageSrc} alt="" />
        <p>
            <button onClick={onRestart}>Revanche</button>
        </p>
    </div>
}