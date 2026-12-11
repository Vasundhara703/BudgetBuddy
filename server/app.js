require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectToDatabase = require('./db');
const expenses = require('./routes/expenses');

const app = express();
app.use(cors());
app.use(express.json({ limit: '20kb' }));
app.use(async (_req, _res, next) => {
  try { await connectToDatabase(); next(); }
  catch (error) { next(error); }
});
app.get('/api/health', (_req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.use('/api/expenses', expenses);
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((error, _req, res, _next) => {
  console.error(error);
  if (error.name === 'ValidationError' || error.name === 'CastError') return res.status(400).json({ message: 'Please check the expense details.' });
  res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

module.exports = app;
