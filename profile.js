async function loadProfile() {
    const user = getUser();
    if (user && user.id) {
        document.getElementById('profile-username').textContent = user.username;
        document.getElementById('profile-rating').textContent = user.rating || 1200;
        const stats = await apiCall(`/user/${user.id}/stats`);
        document.getElementById('games-played').textContent = stats.gamesPlayed || 0;
        document.getElementById('wins').textContent = stats.wins || 0;
        document.getElementById('losses').textContent = stats.losses || 0;
        document.getElementById('draws').textContent = stats.draws || 0;
    }
}
function editProfile() { window.location.href = '/settings.html'; }
document.addEventListener('DOMContentLoaded', loadProfile);