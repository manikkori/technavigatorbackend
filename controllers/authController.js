const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Signup Logic
exports.register = async (req, res) => {
    try {
        const { name, email, password, targetDegree, adminSecret } = req.body;

        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ success: false, message: "User already exists!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Secret key check karke role assign karna
        let assignedRole = 'student';
        if (adminSecret && adminSecret === process.env.ADMIN_SECRET) {
            assignedRole = 'admin';
        }

        user = new User({
            name,
            email,
            password: hashedPassword,
            targetDegree,
            role: assignedRole
        });

        await user.save();
        res.status(201).json({ success: true, message: assignedRole === 'admin' ? "Admin Account Created! 👑" : "Account created successfully! ✨" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error during registration." });
    }
};

// Login Logic
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: false, message: "Invalid email or password!" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Invalid email or password!" });
        }

        // Token mein userId aur role dono daal rahe hain
        const token = jwt.sign(
            { userId: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '7d' }
        );

        res.status(200).json({ 
            success: true, 
            message: "Login successful! 🚀", 
            token,
            user: { id: user._id, name: user.name, role: user.role, targetDegree: user.targetDegree }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error during login." });
    }
};