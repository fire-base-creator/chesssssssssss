function saveGameToLocal(gameData) {
    const games = JSON.parse(localStorage.getItem('saved_games') || '[]');
    games.push({ ...gameData, savedAt: new Date().toISOString() });
    localStorage.setItem('saved_games', JSON.stringify(games));
}
function loadSavedGames() { return JSON.parse(localStorage.getItem('saved_games') || '[]'); }
function clearSavedGames() { localStorage.removeItem('saved_games'); }