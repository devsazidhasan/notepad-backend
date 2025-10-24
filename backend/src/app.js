// src/app.js
require('dotenv').config();
const express = require('express');
const compression = require('compression');
const cors = require('cors');
const { sendError, AppError } = require('./utils/errorHandler');

const userRoutes = require('./modules/users/user.route');
const noteRoutes = require('./modules/notes/note.route');

const app = express();

// Global middlewares
app.use(cors());
app.use(compression());
app.use(express.json({ limit: '5mb' }));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/notes', noteRoutes);

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// 404
app.use((req, res, next) => next(new AppError('Not Found', 404)));

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    sendError(err, req, res);
});

module.exports = app;
