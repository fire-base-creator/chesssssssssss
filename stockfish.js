let stockfishEngine = null;
function initStockfish() {
    if (typeof Stockfish !== 'undefined') {
        Stockfish().then(engine => {
            stockfishEngine = engine;
            engine.addMessageListener(line => {
                if (line.includes('bestmove')) {
                    const bestMove = line.split(' ')[1];
                    if (bestMove && bestMove !== '(none)') {
                        const fromCol = bestMove.charCodeAt(0) - 97;
                        const fromRow = 8 - parseInt(bestMove[1]);
                        const toCol = bestMove.charCodeAt(2) - 97;
                        const toRow = 8 - parseInt(bestMove[3]);
                        if (boardState[fromRow][fromCol]) {
                            movePiece(fromRow, fromCol, toRow, toCol);
                            currentPlayer = 'white';
                            updateDisplay();
                        }
                    }
                }
            });
            engine.postMessage('uci');
        });
    }
}
function botMove() {
    if (!stockfishEngine) { initStockfish(); setTimeout(botMove, 1000); return; }
    const fen = boardToFEN();
    stockfishEngine.postMessage(`position fen ${fen}`);
    const depth = document.getElementById('difficulty')?.value || 10;
    stockfishEngine.postMessage(`go depth ${depth}`);
}
function boardToFEN() {
    let fen = '';
    for (let row of boardState) {
        let empty = 0;
        for (let piece of row) {
            if (piece === '') empty++;
            else { if (empty > 0) { fen += empty; empty = 0; } fen += piece; }
        }
        if (empty > 0) fen += empty;
        fen += '/';
    }
    fen += ` ${currentPlayer === 'white' ? 'w' : 'b'} KQkq - 0 1`;
    return fen;
}