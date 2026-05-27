const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Basic Route to check if server is running
app.get('/', (req, res) => {
    res.send("Tech Navigator 2.0 Backend is Running! 🚀");
});
// Auth Routes
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);
// Career Routes
const careerRoutes = require('./routes/career');
app.use('/api/careers', careerRoutes);
// Roadmap Routes
const roadmapRoutes = require('./routes/roadmap');
app.use('/api/roadmaps', roadmapRoutes);
// Resume Route
const resumeRoutes = require('./routes/resume');
app.use('/api/resume', resumeRoutes);
// User Routes
const userRoutes = require('./routes/user');
app.use('/api/users', userRoutes);
// Quiz Routes
const quizRoutes = require('./routes/quiz');
app.use('/api/quiz', quizRoutes);
// Dashboard Routes
app.use('/api/dashboard', require('./routes/dashboard'));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected Successfully! ✅'))
    .catch((err) => console.log('MongoDB Connection Error: ', err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});