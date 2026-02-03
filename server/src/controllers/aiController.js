const { GoogleGenerativeAI } = require("@google/generative-ai");
const asyncHandler = require("express-async-handler");

// Initialize Gemini with your API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// @desc    Expand short text into detailed content
// @route   POST /api/ai/expand
// @access  Private
const expandContent = asyncHandler(async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    res.status(400);
    throw new Error("No prompt provided");
  }

  try {
    // Use the gemini-pro model for text expansion
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    const tailoredPrompt = `
      You are a helpful productivity assistant. 
      The user has a task: "${prompt}".
      Please expand this into a detailed, actionable description with 3-5 bullet points.
      Keep the tone professional and concise.
    `;

    const result = await model.generateContent(tailoredPrompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ expanded: text });
  } catch (error) {
    console.error("AI Error:", error);
    res.status(500);
    throw new Error("AI Service failed to generate content");
  }
});

module.exports = { expandContent };
