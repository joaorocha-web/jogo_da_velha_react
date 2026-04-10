export default function ScoreBoard({ players, score }) {
    return <section id="score-board">
        <h2>Placar</h2>
        <div className="panel">
            <div className="player-score">
                <span>{players.X.name}</span>
                <span>{score.X}</span>
            </div>
            <div className="player-score">
                <span>{score.O}</span>
                <span>{players.O.name}</span>
            </div>
        </div>
    </section>
}