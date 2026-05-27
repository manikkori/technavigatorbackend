const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    careerTitle: {
        type: String,
        required: true
    },
    currentSkills: {
        type: String,
        required: true
    },
    aiGeneratedPlan: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Roadmap', roadmapSchema);