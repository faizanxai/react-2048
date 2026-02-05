import Tile from "./Tile";

export default function Board({ board }) {
    return (
        <div className="board">
            {board.map((v, i) => (
                <Tile key={i} value={v} />
            ))}
        </div>
    );
}