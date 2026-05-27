const User = require('../models/User');

// Get all users (Admin only)
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.status(200).json({ success: true, users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error fetching users." });
    }
};

// Delete/Terminate a user (Admin only)
exports.deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found!" });
        }
        res.status(200).json({ success: true, message: "Entity Terminated Successfully! 🗑️" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error deleting user." });
    }
};