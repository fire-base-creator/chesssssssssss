let whiteTime = 600, blackTime = 600, timerInterval = null, activeTimer = null;
function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (activeTimer === 'white') { whiteTime--; updateTimerDisplay(); if (whiteTime <= 0) gameOver('black'); }
        if (activeTimer === 'black') { blackTime--; updateTimerDisplay(); if (blackTime <= 0) gameOver('white'); }
    }, 1000);
}
function updateTimerDisplay() {
    document.getElementById('white-time').textContent = formatTime(whiteTime);
    document.getElementById('black-time').textContent = formatTime(blackTime);
}
function formatTime(sec) { return `${Math.floor(sec/60)}:${(sec%60).toString().padStart(2,'0')}`; }
function switchTimer() { activeTimer = activeTimer === 'white' ? 'black' : 'white'; }