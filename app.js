const express = require('express');
const createError = require('http-errors');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const routes = require('./routes');

const app = express();

/* =========================
   Security Middlewares
========================= */
app.use(helmet());

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});
app.use(limiter);

/* =========================
   Body Parsing
========================= */

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

/* =========================
   Routes
========================= */

routes(app);

/* =========================
   404 Handler
========================= */

app.use((req, res, next) => {
    next(createError(404, 'The requested resource was not found.'));
});

/* =========================
   Global Error Handler
========================= */

app.use((error, req, res, next) => {
    console.error(error);

    const statusCode = error.status || 500;

    res.status(statusCode).json({
        status: false,
        message: statusCode === 500 ?
            'Internal Server Error' : error.message
    });
});

module.exports = app;