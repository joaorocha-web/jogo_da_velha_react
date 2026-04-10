export default function GameOver({winner, onRestart}){
    let imageSrc;
   
    if(winner) {
        imageSrc = winner.avatar;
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