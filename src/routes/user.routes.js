// Import express to create routes
const express = require('express');
const router = express.Router();

// Import the user controller function
const { getProfile } = require('../config/controllers/user.controller');

// Import the auth middleware to protect routes
const auth = require('../middleware/auth.middleware');

// Profile route - requires authentication
// First checks if user has valid token, then gets profile
router.get('/profile', auth, getProfile);

// Export the router
module.exports = router;
