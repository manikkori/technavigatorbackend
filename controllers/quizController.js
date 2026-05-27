const Groq = require('groq-sdk');
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// 1. Generate Interest-Based Questions
exports.generateAssessment = async (req, res) => {
    try {
        const prompt = `You are an expert tech career counselor. Generate a 5-question situational and psychological assessment to help a beginner discover their ideal tech career path. 
        Do NOT ask technical trivia (like what is HTML). Ask about their natural interests, problem-solving style, and work preferences (e.g., visual design, pure logic, handling data, managing systems, talking to clients).
        Return ONLY a valid JSON object. Format exactly like this:
        {
            "questions": [
                {
                    "question": "Scenario based question about their natural interests?",
                    "options": ["Option leaning towards Design/UI", "Option leaning towards Logic/Backend", "Option leaning towards Data/Math", "Option leaning towards Cloud/Security"]
                }
            ]
        }`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.1-8b-instant',
            temperature: 0.7, // Thoda high taaki creative questions aayein
            response_format: { type: "json_object" }
        });

        const quizData = JSON.parse(chatCompletion.choices[0]?.message?.content);

        res.status(200).json({ success: true, quiz: quizData.questions });
    } catch (error) {
        console.error("Quiz Gen Error:", error);
        res.status(500).json({ success: false, message: "System failed to generate assessment." });
    }
};

// 2. Analyze User's Answers and Recommend Careers
exports.evaluateResult = async (req, res) => {
    try {
        const { qnaHistory } = req.body;

        const prompt = `You are an expert tech career counselor. Analyze the following responses from a user who took a career discovery test:
        ${JSON.stringify(qnaHistory)}
        
        Based on their choices, recommend the Top 3 best-fit tech career paths for them. 
        Return ONLY a valid JSON object. Format exactly like this:
        {
            "recommendations": [
                {
                    "title": "Exact Career Title (e.g., DevOps Engineer)",
                    "match": 95,
                    "reason": "1-2 lines explaining why this fits their specific choices."
                }
            ]
        }`;

        const chatCompletion = await groq.chat.completions.create({
            messages: [{ role: 'user', content: prompt }],
            model: 'llama-3.1-8b-instant',
            temperature: 0.4,
            response_format: { type: "json_object" }
        });

        const resultData = JSON.parse(chatCompletion.choices[0]?.message?.content);

        res.status(200).json({ success: true, recommendations: resultData.recommendations });
    } catch (error) {
        console.error("Eval Error:", error);
        res.status(500).json({ success: false, message: "System failed to analyze results." });
    }
};