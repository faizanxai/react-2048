import { useState } from "react";
import { createBoard, move, isGameOver } from "../utils/logic";

export default function use2048() {
    const [board, setBoard] = useState(createBoard());
    const [over, setOver] = useState(false);

    const handleMove = (dir) => {
        if (over) return;
        const newBoard = move(board, dir);
        setBoard(newBoard);
        if (isGameOver(newBoard)) setOver(true);
    };

    const reset = () => {
        setBoard(createBoard());
        setOver(false);
    };

    return { board, handleMove, over, reset };
}