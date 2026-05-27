const User = require('../models/User');
const Career = require('../models/Career');
const Roadmap = require('../models/Roadmap');

exports.getSystemStats = async (req, res) => {
    try {
        // Database se saari counts nikalna
        const totalUsers = await User.countDocuments();
        const totalCareers = await Career.countDocuments();
        const totalRoadmaps = await Roadmap.countDocuments();

        // Ek real-time dashboard data object bhejna
        res.status(200).json({
            success: true,
            stats: {
                users: totalUsers,
                careers: totalCareers,
                roadmaps: totalRoadmaps,
                systemHealth: "OPTIMAL",
                serverStatus: "ONLINE"
            }
        });
    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ success: false, message: "System failed to fetch metrics." });
    }
};