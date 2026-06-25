// Validate user registration data
const validateRegistration = (req, res, next) => {
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    
    // Check username
    if (!username || username.length < 3) {
        return res.status(400).json({ message: 'Username must be at least 3 characters' });
    }
    
    // Check email format using regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email address' });
    }
    
    // Check password length
    if (!password || password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    
    // If all validations pass, continue to next function
    next();
};

// Validate user login data
const validateLogin = (req, res, next) => {
    const email = req.body.email;
    const password = req.body.password;
    
    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        return res.status(400).json({ message: 'Invalid email address' });
    }
    
    // Check if password is provided
    if (!password) {
        return res.status(400).json({ message: 'Password is required' });
    }
    
    // If all validations pass, continue to next function
    next();
};

// Export both validation functions
module.exports = {
    validateRegistration: validateRegistration,
    validateLogin: validateLogin
};
