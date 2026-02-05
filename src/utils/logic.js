export const SIZE = 4;

export const createBoard = () => {
    let board = Array(16).fill(0);
    board = addRandom(board);
    board = addRandom(board);
    return board;
};

export const addRandom = (board) => {
    const empty = board
        .map((v, i) => (v === 0 ? i : null))
        .filter((v) => v !== null);

    if (!empty.length) return board;

    const idx = empty[Math.floor(Math.random() * empty.length)];
    const newBoard = [...board];
    newBoard[idx] = Math.random() < 0.9 ? 2 : 4;
    return newBoard;
};

const slide = (row) => {
    row = row.filter((v) => v);
    for (let i = 0; i < row.length - 1; i++) {
        if (row[i] === row[i + 1]) {
            row[i] *= 2;
            row[i + 1] = 0;
        }
    }
    return row.filter((v) => v);
};

export const move = (board, dir) => {
    let newBoard = [...board];
    let score = 0;

    const get = (r, c) => newBoard[r * 4 + c];
    const set = (r, c, v) => (newBoard[r * 4 + c] = v);

    for (let i = 0; i < 4; i++) {
        let row = [];
        for (let j = 0; j < 4; j++) {
            const r = dir === "down" ? 3 - j : j;
            const c = dir === "right" ? 3 - j : j;
            row.push(dir === "left" || dir === "right" ? get(i, c) : get(r, i));
        }

        let merged = slide(row);
        while (merged.length < 4) merged.push(0);

        for (let j = 0; j < 4; j++) {
            const r = dir === "down" ? 3 - j : j;
            const c = dir === "right" ? 3 - j : j;
            dir === "left" || dir === "right"
                ? set(i, c, merged[j])
                : set(r, i, merged[j]);
        }
    }

    if (JSON.stringify(board) !== JSON.stringify(newBoard)) {
        newBoard = addRandom(newBoard);
    }

    return newBoard;
};

export const isGameOver = (board) => {
    if (board.includes(0)) return false;
    for (let i = 0; i < 16; i++) {
        if (board[i] === board[i + 1] || board[i] === board[i + 4]) return false;
    }
    return true;
};