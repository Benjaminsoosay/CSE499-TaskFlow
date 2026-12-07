const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path'); // ADDED FOR FRONTEND

// Load env vars
dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// --- SERVE THE FRONTEND ---
// This tells Express to look in the 'public' folder for index.html
app.use(express.static(path.join(__dirname, 'public'))); 

// Routes
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// Connect to Database
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/taskflow');
        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('Database connection error:', error);
        process.exit(1);
    }
};

connectDB();

const PORT = process.env.PORT || 5000;

// Only listen if not in test environment
if (process.env.NODE_ENV !== 'test') {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app; // Export for testing