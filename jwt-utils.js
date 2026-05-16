const jwt = require('jsonwebtoken');
function generateToken(userId, username) {
    return jwt.sign({ userId, username }, process.env.JWT_SECRET, { expiresIn: '7d' });
}
function verifyToken(token) {
    try { return jwt.verify(token, process.env.JWT_SECRET); }
    catch { return null; }
}
module.exports = { generateToken, verifyToken };