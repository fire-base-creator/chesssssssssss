const API_URL = 'https://api.chess.com';
let token = localStorage.getItem('auth_token');
let currentUser = JSON.parse(localStorage.getItem('user') || 'null');

async function login() {
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
    });
    if (res.ok) {
        const data = await res.json();
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/dashboard.html';
    } else { alert('Login failed'); }
}

async function register() {
    const username = document.getElementById('username')?.value;
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password })
    });
    if (res.ok) {
        const data = await res.json();
        localStorage.setItem('auth_token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/dashboard.html';
    } else { alert('Registration failed'); }
}

function logout() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    window.location.href = '/login.html';
}

function getToken() { return localStorage.getItem('auth_token'); }
function getUser() { return JSON.parse(localStorage.getItem('user') || '{}'); }