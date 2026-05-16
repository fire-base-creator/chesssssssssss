const mongoose = require('mongoose');
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/chess');
        console.log('Database connected');
    } catch (err) { console.error('DB error:', err); }
}
module.exports = { connectDB };