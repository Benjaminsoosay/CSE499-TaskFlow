const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const authMiddleware = require('../middleware/authMiddleware');

// Apply auth middleware to all routes in this file
router.use(authMiddleware);

// Create a Task
router.post('/', async (req, res) => {
    try {
        const { title, description } = req.body;
        
        // Safely get the user ID regardless of how the token was decoded
        const userId = req.user.id || req.user._id || req.user;

        const newTask = new Task({
            title,
            description,
            user: userId 
        });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error: error.message });
    }
});

// Get all Tasks for the logged-in user
router.get('/', async (req, res) => {
    try {
        const userId = req.user.id || req.user._id || req.user;
        const tasks = await Task.find({ user: userId }).sort({ createdAt: -1 });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks', error: error.message });
    }
});

module.exports = router;