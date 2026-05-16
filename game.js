let board, gameRunning = true, currentPlayer = 'white', vsBot = false, selectedSquare = null, validMoves = [], moveHistory = [];
let boardState = [
    ['r','n','b','q','k','b','n','r'],
    ['p','p','p','p','p','p','p','p'],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['','','','','','','',''],
    ['P','P','P','P','P','P','P','P'],
    ['R','N','B','Q','K','B','N','R']
];
function initGame() { boardState = [...]; currentPlayer = 'white'; gameRunning = true; selectedSquare = null; validMoves = []; updateDisplay(); }