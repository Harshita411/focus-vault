const axios = require("axios");

const generateAIInsights = async (content) => {
  const rawKey = process.env.GEMINI_API_KEY;
  if (!rawKey) {
    console.error("❌ FATAL: GEMINI_API_KEY is missing!");
    return null;
  }
  const apiKey = rawKey.trim();

  try {
    // 👇 FIXED: Using the stable alias from your list
    const modelName = "gemini-flash-latest";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

    const payload = {
      contents: [
        {
          parts: [
            {
              text: `
            Analyze this text: "${content}"
            
            Return a STRICT JSON object (no markdown, no backticks) with these fields:
            {
              "summary": "1 sentence summary",
              "tags": ["tag1", "tag2", "tag3"],
              "complexity": "light",
              "title": "Short Title"
            }
          `,
            },
          ],
        },
      ],
    };

    console.log(`🧠 Requesting ${modelName}...`);
    const response = await axios.post(url, payload, {
      headers: { "Content-Type": "application/json" },
    });

    const candidates = response.data.candidates;
    if (!candidates || candidates.length === 0) {
      console.error("❌ Google returned no candidates.");
      return null;
    }

    let text = candidates[0].content.parts[0].text;
    console.log("📥 AI Success!");

    // Clean up markdown
    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    return JSON.parse(text);
  } catch (error) {
    console.error("❌ AI ERROR DETAILS:");
    if (error.response) {
      console.error(`Status: ${error.response.status}`);
      console.error(`Message: ${JSON.stringify(error.response.data, null, 2)}`);
    } else {
      console.error(error.message);
    }
    return null;
  }
};

module.exports = { generateAIInsights };
