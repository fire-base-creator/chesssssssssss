async function loadGameHistory() {
    const games = await apiCall('/user/games');
    const container = document.getElementById('games-list');
    if (container) {
        container.innerHTML = games.map(game => `
            <div class="game-card">
                <span>${formatDate(game.date)}</span>
                <span>${game.result}</span>
                <span>Moves: ${game.moveCount}</span>
                <button onclick="viewGame('${game.id}')">Replay</button>
            </div>
        `).join('');
    }
}
function viewGame(gameId) { window.location.href = `/replay.html?id=${gameId}`; }
document.addEventListener('DOMContentLoaded', loadGameHistory);