// Import necessary modules
const express = require('express'); // Express framework for creating the server
const mongoose = require('mongoose'); // Mongoose for interacting with MongoDB
const cors = require('cors'); // CORS to allow cross-origin requests (e.g., from frontend to backend)
require('dotenv').config(); // Load environment variables from .env file

// Initialize the Express application
const app = express();

// Define the port the server will run on (defaults to 5000 if not specified in .env)
const PORT = process.env.PORT || 5000;

console.log('🚀 Starting Recipe Sharing Server...');
console.log('PORT:', PORT);
console.log('MONGO_URI configured:', !!process.env.MONGO_URI);

// Middleware Configuration
// CORS middleware allows your React frontend (running on a different port) to talk to this backend
app.use(cors());
console.log('✅ CORS middleware enabled');

// Express JSON middleware parses incoming JSON requests so we can access data in req.body
app.use(express.json());

// MongoDB Database Connection
// We connect to the MongoDB URI defined in the .env file
console.log('🔗 Attempting to connect to MongoDB...');
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB successfully')) // Success callback
    .catch((err) => {
        console.error('❌ MongoDB connection error:', err.message);
        console.error('MONGO_URI configured:', process.env.MONGO_URI ? 'Yes' : 'No');
    }); // Error callback

// Route Handlers
// Import the routes for recipe-related operations
const recipeRoutes = require('./routes/recipes');

// Use the recipe routes for any request starting with /api/recipes
// For example, a GET request to /api/recipes will be handled by the router
app.use('/api/recipes', recipeRoutes);
console.log('✅ Recipe routes registered at /api/recipes');

// Basic Route for root URL to verify server is running
app.get('/', (req, res) => {
    res.send('Recipe Sharing API is running...');
});

// Start the Server
// This tells the server to listen for incoming requests on the specified port
app.listen(PORT, () => {
    console.log(`\n✅ Server is running on port ${PORT}`);
    console.log(`📍 API endpoint: http://localhost:${PORT}/api/recipes`);
    console.log('Ready to receive requests...\n');
});
