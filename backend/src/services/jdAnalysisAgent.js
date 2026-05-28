const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeJD(jdText) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

  const prompt = `You are an expert ATS analyst.

Analyze this job description and extract the most important keywords a resume must contain to pass ATS screening.

Return ONLY a valid JSON object, no markdown, no explanation:
{
  "keywords": ["keyword1", "keyword2"],
  "requiredSkills": ["skill1", "skill2"],
  "niceToHaveSkills": ["skill3"],
  "experienceLevel": "junior|mid|senior",
  "jobTitle": "detected job title"
}

Rules:
- Extract 15-25 keywords maximum
- Include technical skills, tools, frameworks
- Use exact casing from the JD
- No duplicates

Job Description:
${jdText}`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text().trim();
  const cleaned = raw.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    throw new Error('Gemini returned malformed JSON: ' + cleaned.slice(0, 100));
  }
}

module.exports = { analyzeJD };
