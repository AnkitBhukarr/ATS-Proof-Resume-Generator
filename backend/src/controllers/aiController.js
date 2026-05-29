const { analyzeJD } = require("../services/jdAnalysisAgent");
const { rewriteBullet } = require("../services/aiRewriteService");

exports.analyzeJDController = async (req, res, next) => {
  try {
    const { jdText } = req.body;
    
    if (!jdText || jdText.trim().length === 0) {
      return res.status(400).json({ error: "Job description is required" });
    }

    console.log("Analyzing JD...");
    const result = await analyzeJD(jdText);
    
    res.json({
      keywords: result.keywords || [],
      remaining: res.locals.remaining || 9
    });
  } catch (err) {
    console.error("JD Analysis error:", err);
    res.status(500).json({ error: err.message || "Failed to analyze JD" });
  }
};

exports.rewriteBulletController = async (req, res, next) => {
  try {
    const { bullet, keywords, role } = req.body;
    
    if (!bullet) {
      return res.status(400).json({ error: "Bullet text is required" });
    }

    console.log("Rewriting bullet...");
    const rewritten = await rewriteBullet(bullet, keywords, role);
    
    res.json({
      rewritten: rewritten,
      remaining: res.locals.remaining || 9
    });
  } catch (err) {
    console.error("Rewrite error:", err);
    res.status(500).json({ error: err.message || "Failed to rewrite bullet" });
  }
};

exports.coverLetterController = async (req, res, next) => {
  try {
    const { resume, jd, company, role } = req.body;
    
    if (!company || !role) {
      return res.status(400).json({ error: "Company and role are required" });
    }

    console.log("Generating cover letter...");
    const letter = await rewriteBullet(`Write a cover letter for ${company} for a ${role} position`, [], role);
    
    res.json({
      letter: letter,
      remaining: res.locals.remaining || 9
    });
  } catch (err) {
    console.error("Cover letter error:", err);
    res.status(500).json({ error: err.message || "Failed to generate cover letter" });
  }
};
