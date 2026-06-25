// Import mongoose to connect to MongoDB
const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');

        console.log('MONGO_URL is:', process.env.MONGO_URL);   // <-- NEW LINE, add this
        await mongoose.connect(process.env.MONGO_URL);

        console.log('Connected to Database');
    } catch (error) {
        console.error('Database connection error:', error.message);
        console.log('Check your network connection and MongoDB Atlas whitelist settings');
    }
};

module.exports = connectDB;
