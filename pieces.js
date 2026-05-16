function isValidMove(piece, fromRow, fromCol, toRow, toCol) {
    const dr = toRow - fromRow, dc = toCol - fromCol;
    const pieceType = piece.toLowerCase();
    const isWhite = piece === piece.toUpperCase() && piece !== '';
    const target = boardState[toRow][toCol];
    if (target && (isWhite ? target === target.toUpperCase() : target === target.toLowerCase())) return false;
    if (pieceType === 'p') {
        const dir = isWhite ? -1 : 1;
        if (dc === 0 && !target && dr === dir) return true;
        if (dc === 0 && !target && dr === dir*2 && (isWhite ? fromRow===6 : fromRow===1) && !boardState[fromRow+dir][fromCol]) return true;
        if (Math.abs(dc) === 1 && dr === dir && target) return true;
        return false;
    }
    if (pieceType === 'r') return (dr === 0 || dc === 0) && isClearPath(fromRow, fromCol, toRow, toCol);
    if (pieceType === 'n') {
        return (Math.abs(dr)===2 && Math.abs(dc)===1) || (Math.abs(dr)===1 && Math.abs(dc)===2);
    }
    if (pieceType === 'b') return Math.abs(dr) === Math.abs(dc) && isClearPath(fromRow, fromCol, toRow, toCol);
    if (pieceType === 'q') return (dr===0||dc===0||Math.abs(dr)===Math.abs(dc)) && isClearPath(fromRow, fromCol, toRow, toCol);
    if (pieceType === 'k') return Math.abs(dr) <= 1 && Math.abs(dc) <= 1;
    return false;
}
function isClearPath(fromRow, fromCol, toRow, toCol) {
    const dr = Math.sign(toRow - fromRow), dc = Math.sign(toCol - fromCol);
    let r = fromRow + dr, c = fromCol + dc;
    while (r !== toRow || c !== toCol) {
        if (boardState[r][c]) return false;
        r += dr; c += dc;
    }
    return true;
}