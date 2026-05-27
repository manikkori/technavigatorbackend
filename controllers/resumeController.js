const pdfParse = require('pdf-extraction'); // <-- Naya package yahan import kiya
const Groq = require('groq-sdk');

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

exports.analyzeResume = async (req, res) => {
    try {
        // Check agar file aayi hai ya nahi
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Please upload a PDF resume!" });
        }

        // 1. PDF Buffer ko text mein convert karna
        const pdfData = await pdfParse(req.file.buffer);
        const resumeText = pdfData.text;

        // User ka target role body se lena
        const targetRole = req.body.targetRole || req.user?.targetDegree || "Tech Industry Professional";

        // 2. Groq AI ko prompt bhejna
        const prompt = `Act as an expert strict ATS (Applicant Tracking System) and Tech Recruiter.
        I am applying for a ${targetRole} role. Here is my resume text:
        "${resumeText}"
        
        Please analyze this resume and provide:
        1. An overall ATS Score (out of 100).
        2. Top 3 Missing Skills for a ${targetRole}.
        3. 3 Practical Improvement Tips.
        
        Keep the response crisp and format it beautifully in Markdown.`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.1-8b-instant',
            temperature: 0.5,
        });

        const aiFeedback = chatCompletion.choices[0]?.message?.content;

        res.status(200).json({ 
            success: true, 
            message: "Resume analyzed successfully! 🚀",
            analysis: aiFeedback
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error);
        res.status(500).json({ success: false, message: "Server error during resume analysis." });
    }
};