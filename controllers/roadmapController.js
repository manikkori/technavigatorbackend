const Roadmap = require('../models/Roadmap');
const Groq = require('groq-sdk');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.generateRoadmap = async (req, res) => {
    try {
        // 🔥 DEBUG LINE: Ye terminal me print karega ki token me kya data aa rha h
        console.log("Decoded Token Data:", req.user); 

        // 🛠️ THE ULTIMATE ID EXTRACTOR: Har possible jagah check karega
        const userId = req.user?._id || req.user?.id || req.user?.userId || req.userId || (req.user?.user && req.user.user.id);

        if (!userId) {
            console.log("❌ ERROR: userId is still undefined!");
            return res.status(400).json({ success: false, message: "Auth Error: Could not extract User ID." });
        }

        const { careerTitle, currentSkills, language } = req.body;
        
        const chat = await groq.chat.completions.create({
            messages: [{ role: 'user', content: `Generate 6-month roadmap for ${careerTitle} having ${currentSkills}. Language: ${language}` }],
            model: 'llama-3.1-8b-instant'
        });

        const aiGeneratedPlan = chat.choices[0].message.content;

        const roadmap = new Roadmap({ userId, careerTitle, currentSkills, aiGeneratedPlan });
        await roadmap.save();
        
        res.status(201).json({ success: true, roadmap });
    } catch (error) {
        console.error("GEN_ERR:", error);
        res.status(500).json({ success: false, message: "Generation Failed!" });
    }
};

exports.getHistory = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id || req.user?.userId || req.userId || (req.user?.user && req.user.user.id);
        
        if (!userId) {
            return res.status(400).json({ success: false, message: "Auth Error: User ID missing." });
        }

        const roadmaps = await Roadmap.find({ userId }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, roadmaps });
    } catch (error) {
        console.error("HISTORY_ERR:", error);
        res.status(500).json({ success: false, message: "History Fetch Failed" });
    }
};

exports.askDoubt = async (req, res) => {
    try {
        const { question, roadmapContext } = req.body;
        const chat = await groq.chat.completions.create({
            messages: [{ role: 'user', content: `Context: ${roadmapContext || 'None'}. Doubt: ${question}` }],
            model: 'llama-3.1-8b-instant'
        });
        res.status(200).json({ success: true, answer: chat.choices[0].message.content });
    } catch (error) {
        console.error("CHAT_ERR:", error);
        res.status(500).json({ success: false, message: "AI Mentor Error" });
    }
};