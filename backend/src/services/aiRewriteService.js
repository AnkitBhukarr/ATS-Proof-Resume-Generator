const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function rewriteBullet({ bullet, keywords, role }) {
  const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
  const keywordList = (keywords || []).slice(0, 10).join(', ');

  const prompt = `You are an expert resume writer specializing in ATS optimization.

Rewrite this resume bullet point for a ${role} role.

Rules:
- Start with a strong action verb
- Include 1-2 of these keywords naturally: ${keywordList}
- Keep or add quantifiable metrics if possible
- Keep it under 20 words
- Return ONLY the rewritten bullet, nothing else

Original bullet: "${bullet}"`;

  const result = await model.generateContent(prompt);
  return { rewritten: result.response.text().trim() };
}

async function rewriteAllBullets({ bullets, keywords, role }) {
  const results = await Promise.all(
    bullets.map(bullet => rewriteBullet({ bullet, keywords, role }))
  );
  return results.map(r => r.rewritten);
}

module.exports = { rewriteBullet, rewriteAllBullets };
