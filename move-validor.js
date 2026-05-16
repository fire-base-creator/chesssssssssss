function getValidMovesForPiece(row, col, piece) {
    const moves = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (isValidMove(piece, row, col, r, c)) {
                moves.push({ row: r, col: c });
            }
        }
    }
    return moves;
}
function handleSquareClick(row, col) {
    if (!gameRunning) return;
    if (selectedSquare === null) {
        const piece = boardState[row][col];
        if (piece && ((currentPlayer === 'white' && piece === piece.toUpperCase()) || (currentPlayer === 'black' && piece === piece.toLowerCase()))) {
            selectedSquare = { row, col };
            validMoves = getValidMovesForPiece(row, col, piece);
            updateDisplay();
        }
    } else {
        if (validMoves.some(m => m.row === row && m.col === col)) {
            movePiece(selectedSquare.row, selectedSquare.col, row, col);
            currentPlayer = currentPlayer === 'white' ? 'black' : 'white';
            selectedSquare = null;
            validMoves = [];
            updateDisplay();
            if (vsBot && currentPlayer === 'black' && gameRunning) setTimeout(botMove, 500);
        } else {
            selectedSquare = null;
            validMoves = [];
            updateDisplay();
        }
    }
}
function movePiece(fromRow, fromCol, toRow, toCol) {
    const piece = boardState[fromRow][fromCol];
    boardState[toRow][toCol] = piece;
    boardState[fromRow][fromCol] = '';
    moveHistory.push(`${piece} ${fromRow},${fromCol} → ${toRow},${toCol}`);
    updateMoveList();
}
function updateMoveList() {
    const listDiv = document.getElementById('move-history');
    if (listDiv) listDiv.innerHTML = moveHistory.map((m,i) => `<div>${i+1}. ${m}</div>`).join('');
}