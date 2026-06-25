// Import mongoose to work with MongoDB
const mongoose = require('mongoose');

// Define the structure for user documents
const userSchema = new mongoose.Schema({
    // Username field - must be unique
    username: {
        type: String,
        required: true,
        unique: true
    },
    // Email field - must be unique
    email: {
        type: String,
        required: true,
        unique: true
    },
    // Password field - will store hashed password
    password: {
        type: String,
        required: true
    }
});

// Create and export the User model
module.exports = mongoose.model('User', userSchema);
