const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

// Updated to the latest Gemini 3 Flash model
const MODEL = "gemini-3-flash-preview"; 

// Using the v1beta endpoint which supports latest preview features
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

async function runChat(prompt) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        // Gemini 3 specific: Recommended configuration
        generationConfig: {
          temperature: 1.0, // Best for Gemini 3 reasoning
          maxOutputTokens: 2048,
        },
        // Optional: reasoning effort (only for Gemini 3)
        // thinking_level: "high" 
      }),
    });

    if (!response.ok) {
      const err = await response.json(); // API returns JSON errors
      throw new Error(err.error?.message || "Unknown API error");
    }

    const data = await response.json();

    // The response structure remains consistent with previous versions
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

  } catch (error) {
    console.error("Gemini 3 API Error:", error.message);
    return `Error: ${error.message}`;
  }
}

export default runChat;