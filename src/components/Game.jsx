import { useEffect } from "react";
import use2048 from "../hooks/use2048";
import Board from "./Board";
import GameOver from "./GameOver";

export default function Game() {
    const { board, handleMove, over, reset } = use2048();

    useEffect(() => {
        const onKey = (e) => {
            const map = {
                ArrowUp: "up",
                ArrowDown: "down",
                ArrowLeft: "left",
                ArrowRight: "right",
            };
            if (map[e.key]) handleMove(map[e.key]);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [handleMove]);

    return (
        <div className="game">
            <Board board={board} />
            {over && <GameOver onReset={reset} />}
        </div>
    );
}