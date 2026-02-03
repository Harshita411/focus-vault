require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function listModels() {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.log("❌ No API Key found in .env");
    return;
  }

  console.log("🔑 Using Key:", key.substring(0, 10) + "...");

  try {
    const genAI = new GoogleGenerativeAI(key);
    // Get the model object itself, not a specific generative model
    // We are just querying the API for available models
    // Note: The library doesn't have a direct 'listModels' helper on the main class in all versions,
    // so we will use the standard fetch/axios to be 100% sure.

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${key}`,
    );
    const data = await response.json();

    if (data.error) {
      console.error("❌ API Error:", data.error.message);
    } else {
      console.log("✅ AVAILABLE MODELS FOR YOUR KEY:");
      data.models.forEach((m) => {
        // Only show models that support content generation
        if (m.supportedGenerationMethods.includes("generateContent")) {
          console.log(`   - ${m.name.replace("models/", "")}`);
        }
      });
    }
  } catch (error) {
    console.error("❌ Script Error:", error.message);
  }
}

listModels();
