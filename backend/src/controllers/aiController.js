const { analyzeJD } = require('../services/jdAnalysisAgent');
const { rewriteBullet } = require('../services/aiRewriteService');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { buildCoverLetterPrompt } = require('../prompts/coverLetter.prompt');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function analyzeJDController(req, res, next) {
  try {
    const { jdText } = req.body;
    if (!jdText?.trim()) return res.status(400).json({ error: 'jdText is required' });
    const analysis = await analyzeJD(jdText);
    res.json(analysis);
  } catch (err) {
    next(err);
  }
}

async function rewriteBulletController(req, res, next) {
  try {
    const { bullet, keywords, role } = req.body;
    if (!bullet?.trim()) return res.status(400).json({ error: 'bullet is required' });
    const result = await rewriteBullet({ bullet, keywords: keywords || [], role: role || '' });
    res.json(result);
  } catch (err) {
    next(err);
  }
}

async function coverLetterController(req, res, next) {
  try {
    const { resume, jd, company, role } = req.body;
    if (!company || !role) return res.status(400).json({ error: 'company and role are required' });

    if (req.user.plan !== 'pro') {
      return res.status(403).json({ error: 'Cover letter generation requires Pro plan' });
    }

    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
    const prompt = buildCoverLetterPrompt({ resume, jd, company, role });
    const result = await model.generateContent(prompt);

    res.json({ coverLetter: result.response.text().trim() });
  } catch (err) {
    next(err);
  }
}

module.exports = { analyzeJDController, rewriteBulletController, coverLetterController };
