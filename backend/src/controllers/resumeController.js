const Resume = require('../models/Resume');
const { renderResumePDF } = require('../pdf/pdfRenderer');

async function createResume(req, res, next) {
  try {
    const resume = await Resume.create({
      userId: req.user.id,
      data: req.body.resume,
    });
    res.status(201).json(resume);
  } catch (err) {
    next(err);
  }
}

async function getResumes(req, res, next) {
  try {
    const resumes = await Resume.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(resumes);
  } catch (err) {
    next(err);
  }
}

async function generatePDF(req, res, next) {
  try {
    const { resume } = req.body;
    if (!resume) return res.status(400).json({ error: 'resume data is required' });

    const pdfBuffer = await renderResumePDF(resume);

    const filename = `${resume.personal?.name || 'resume'}-careerforge.pdf`
      .replace(/[^a-z0-9.\-_]/gi, '_');

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.send(pdfBuffer);
  } catch (err) {
    next(err);
  }
}

module.exports = { createResume, getResumes, generatePDF };