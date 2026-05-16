function initTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.body.className = theme;
    const toggle = document.getElementById('theme-toggle');
    if (toggle) toggle.addEventListener('click', toggleTheme);
}
function toggleTheme() {
    const current = document.body.className;
    const newTheme = current === 'light' ? 'dark' : 'light';
    document.body.className = newTheme;
    localStorage.setItem('theme', newTheme);
}
document.addEventListener('DOMContentLoaded', initTheme);