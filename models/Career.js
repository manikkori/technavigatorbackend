const mongoose = require('mongoose');

const CareerSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    topSkills: {
        type: [String], // Array of strings (e.g., ['React', 'Node.js'])
        required: true
    },
    marketDemand: {
        type: String,
        enum: ['High', 'Medium', 'Low'],
        default: 'Medium'
    },
    avgSalary: {
        type: String,
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('Career', CareerSchema);