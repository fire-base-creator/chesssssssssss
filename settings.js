function loadSettings() {
    const theme = localStorage.getItem('theme') || 'light';
    const sound = localStorage.getItem('sound') !== 'false';
    const difficulty = localStorage.getItem('difficulty') || 'medium';
    document.getElementById('theme').value = theme;
    document.getElementById('sound').checked = sound;
    document.getElementById('difficulty').value = difficulty;
    applyTheme(theme);
}
function saveSettings() {
    const theme = document.getElementById('theme').value;
    const sound = document.getElementById('sound').checked;
    const difficulty = document.getElementById('difficulty').value;
    localStorage.setItem('theme', theme);
    localStorage.setItem('sound', sound);
    localStorage.setItem('difficulty', difficulty);
    applyTheme(theme);
    showToast('Settings saved!');
}
function applyTheme(theme) { document.body.className = theme; }
document.addEventListener('DOMContentLoaded', loadSettings);