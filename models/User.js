const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    targetDegree: {
        type: String,
        default: "MCA"
    },
    role: {
        type: String,
        enum: ['student', 'admin'],
        default: 'student' // By default har naya user student hoga
    }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);