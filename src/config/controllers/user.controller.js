// Import the User model
const User = require('../../models/user.model');

// Get user profile (protected route)
const getProfile = async (req, res) => {
    try {
        console.log('Fetching profile for user:', req.userId);

        // Find user by ID (from the auth middleware)
        // Don't include the password field in the response
        const user = await User.findById(req.userId).select('-password');
        
        // Check if user exists
        if (!user) {
            console.log('User not found');
            return res.status(404).json({ message: 'User not found' });
        }

        console.log('Profile found for user:', user.username);
        
        // Send user data back
        res.status(200).json(user);
    } catch (error) {
        console.error('Error fetching profile:', error);
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

// Export the function
module.exports = {
    getProfile: getProfile
};
