export default function GameOver({ onReset }) {
    return (
        <div className="overlay">
            <img src="/images/game-over.gif" />
            <button onClick={onReset}>
                <img src="/images/try-again.gif" />
            </button>
        </div>
    );
}