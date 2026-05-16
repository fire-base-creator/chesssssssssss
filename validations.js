function validateEmail(email) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email); }
function validatePassword(password) { return password.length >= 6; }
function validateUsername(username) { return username.length >= 3 && username.length <= 20 && /^[a-zA-Z0-9_]+$/.test(username); }
module.exports = { validateEmail, validatePassword,