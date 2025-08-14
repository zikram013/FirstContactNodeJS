//App wiring. Middleware, routes, error handling
const express = require('express');
const cors = require('cors');

const healthRoutes = require('./routes/health.routes');
const todosRoutes = require('./routes/todos.routes');

const app = express();

// Middlewares
app.use(cors());                 // Enable CORS
app.use(express.json());         // Parse JSON body

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/todos', todosRoutes);

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ error: 'Not Found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err); // Log for diagnostics
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

module.exports = app;