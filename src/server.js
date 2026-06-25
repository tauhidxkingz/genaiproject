// Load environment variables from .env file
require('dotenv').config();

// Import the express app
const app = require('./app');

// Import database connection function
const connectDB = require('./config/database');

// Connect to MongoDB database
connectDB();

// Get port from environment or use default
const port = process.env.PORT || 3001;

// Start the server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
