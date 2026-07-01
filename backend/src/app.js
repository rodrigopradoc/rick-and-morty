const express = require('express');
const cors = require('cors');
const charactersRouter = require('./routes/characters');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
}));
app.use(express.json());

app.use('/characters', charactersRouter);

app.use(errorHandler);

module.exports = app;
