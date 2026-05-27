const Career = require('../models/Career');

// 1. Naya Career Add Karna (Sirf Admin ke liye)
exports.addCareer = async (req, res) => {
    try {
        const { title, description, topSkills, marketDemand, avgSalary } = req.body;
        
        // Check karte hain ki career pehle se to nahi hai
        const existingCareer = await Career.findOne({ title });
        if (existingCareer) {
            return res.status(400).json({ success: false, message: "Yeh career pehle se exist karta hai!" });
        }

        const newCareer = new Career({
            title, 
            description, 
            topSkills, 
            marketDemand, 
            avgSalary
        });

        await newCareer.save();
        res.status(201).json({ success: true, message: "Career added successfully! 🚀", career: newCareer });

    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error adding career." });
    }
};

// 2. Saare Careers Fetch Karna (Sabke liye - Students & Admin)
exports.getAllCareers = async (req, res) => {
    try {
        const careers = await Career.find();
        res.status(200).json({ success: true, count: careers.length, careers });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: "Server Error fetching careers." });
    }
};