// Import express to create routes
const express = require('express');
const router = express.Router();

// Import the controller functions
const { register, login } = require('../config/controllers/auth.controller');

// Import validation middleware
const { validateRegistration, validateLogin } = require('../middleware/validation.middleware');

// Register route - validates input first, then calls register function
router.post('/register', validateRegistration, register);

// Login route - validates input first, then calls login function
router.post('/login', validateLogin, login);

// Export the router so it can be used in app.js
module.exports = router;
