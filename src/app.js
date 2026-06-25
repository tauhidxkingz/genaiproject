// Import express framework
const express = require('express');

// Create the express app
const app = express();

// Import route files
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');

// Middleware to parse JSON bodies
app.use(express.json());

// Register routes
// All authentication routes will be prefixed with /api/auth
app.use('/api/auth', authRoutes);

// All user routes will be prefixed with /api/users
app.use('/api/users', userRoutes);

// Export the app to use in server.js
module.exports = app;
