function updateDisplay() {
    const boardDiv = document.getElementById('chessboard');
    if (!boardDiv) return;
    boardDiv.innerHTML = '';
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const piece = boardState[r][c];
            const square = document.createElement('div');
            square.className = `square ${(r+c)%2===0 ? 'light' : 'dark'}`;
            if (selectedSquare && selectedSquare.row === r && selectedSquare.col === c) square.classList.add('selected');
            if (validMoves.some(m => m.row === r && m.col === c)) square.classList.add('valid-move');
            square.textContent = getPieceSymbol(piece);
            square.onclick = () => handleSquareClick(r, c);
            boardDiv.appendChild(square);
        }
    }
}
function getPieceSymbol(p) {
    const symbols = { 'K':'♔','Q':'♕','R':'♖','B':'♗','N':'♘','P':'♙','k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟' };
    return symbols[p] || '';
}