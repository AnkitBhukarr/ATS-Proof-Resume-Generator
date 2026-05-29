const { GoogleGenerativeAI } = require("@google/generative-ai");

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function rewriteBullet(bullet, keywords = [], role = "") {
  try {
    const model = client.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const keywordStr = keywords.length > 0 ? `Include these keywords naturally: ${keywords.join(", ")}` : "";
    
    const prompt = `Rewrite this resume bullet point to be more impactful and ATS-friendly. Keep it under 20 words. ${keywordStr}

Original: ${bullet}

Return ONLY the rewritten bullet, no explanations.`;

    const result = await model.generateContent(prompt);
    return result.response.text().trim();
  } catch (err) {
    console.error("Rewrite error:", err);
    return bullet;
  }
}

module.exports = { rewriteBullet };
