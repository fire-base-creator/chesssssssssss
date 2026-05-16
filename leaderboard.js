async function loadLeaderboard() {
    const rankings = await apiCall('/leaderboard');
    const tbody = document.getElementById('rankings-body');
    if (tbody) {
        tbody.innerHTML = '';
        rankings.forEach((user, i) => {
            const row = tbody.insertRow();
            row.insertCell(0).textContent = i + 1;
            row.insertCell(1).textContent = user.username;
            row.insertCell(2).textContent = user.rating;
            row.insertCell(3).textContent = user.wins;
        });
    }
}
document.addEventListener('DOMContentLoaded', loadLeaderboard);