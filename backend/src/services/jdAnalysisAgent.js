const { GoogleGenerativeAI } = require("@google/generative-ai");

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeJD(jdText) {
  try {
    const model = client.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const prompt = `Extract key technical and soft skills from this job description. Return ONLY a JSON object with a "keywords" array of 10-15 skills.

Job Description:
${jdText}

Response format:
{"keywords": ["skill1", "skill2", ...]}`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return { keywords: ["experience", "skills", "education"] };
    }
    
    const parsed = JSON.parse(jsonMatch[0]);
    return { keywords: parsed.keywords || [] };
  } catch (err) {
    console.error("JD Analysis error:", err);
    return { keywords: [] };
  }
}

module.exports = { analyzeJD };
