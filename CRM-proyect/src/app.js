// src/app.js
const express = require('express');
const app = express();
const routes = require('./routes');

app.use(express.json()); // Para interpretar JSON en peticiones
app.use('/', routes);    // Usa las rutas definidas

module.exports = app;
