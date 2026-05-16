console.log('Chess Platform Loaded');
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('auth_token');
    if (token && window.location.pathname === '/') {
        window.location.href = '/dashboard.html';
    }
});