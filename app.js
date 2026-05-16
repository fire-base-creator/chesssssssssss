const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, '../frontend/public')));
app.use(express.json());
module.exports = app;