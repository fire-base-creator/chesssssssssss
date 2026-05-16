let soundEnabled = localStorage.getItem('sound') !== 'false';
function playSound(soundName) {
    if (!soundEnabled) return;
    const audio = new Audio(`/assets/${soundName}.mp3`);
    audio.play().catch(e => console.log('Sound error:', e));
}
function playMoveSound() { playSound('move-sound'); }
function playCaptureSound() { playSound('capture-sound'); }
function playCheckSound() { playSound('check-sound'); }
function playWinSound() { playSound('win-sound'); }