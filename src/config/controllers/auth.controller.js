// Import the User model and required packages
const User = require('../../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Register a new user
const register = async (req, res) => {
    try {
        // Get user data from request body
        const username = req.body.username;
        const email = req.body.email;
        const password = req.body.password;

        console.log('Attempting to register user:', email);

        // Check if user already exists
        const existingUser = await User.findOne({ email: email });
        if (existingUser) {
            console.log('User already exists');
            return res.status(400).json({ message: 'User already exists' });
        }

        // Hash the password for security
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Create new user
        const newUser = new User({
            username: username,
            email: email,
            password: hashedPassword
        });

        // Save user to database
        const savedUser = await newUser.save();
        console.log('User saved successfully');

        // Create JWT token
        const token = jwt.sign(
            { userId: savedUser._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Send response with token and user info
        res.status(201).json({
            message: 'User registered successfully',
            token: token,
            user: {
                id: savedUser._id,
                username: savedUser.username,
                email: savedUser.email
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Login existing user
const login = async (req, res) => {
    try {
        // Get login data from request
        const email = req.body.email;
        const password = req.body.password;

        console.log('Login attempt for:', email);

        // Find user by email
        const user = await User.findOne({ email: email });
        
        // Check if user exists
        if (!user) {
            console.log('User not found');
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (!isPasswordValid) {
            console.log('Invalid password');
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        console.log('Login successful');

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        // Send response with token
        res.status(200).json({
            message: 'Login successful',
            token: token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Export the functions
module.exports = {
    register: register,
    login: login
};
