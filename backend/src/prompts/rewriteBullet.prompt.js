const buildJDAnalysisPrompt = (jdText) => `
You are an expert ATS (Applicant Tracking System) analyst.

Analyze the following job description and extract the most important keywords and skills that a candidate's resume must contain to pass ATS screening.

Return ONLY a valid JSON object in this exact format:
{
  "keywords": ["keyword1", "keyword2", "keyword3", ...],
  "requiredSkills": ["skill1", "skill2"],
  "niceToHaveSkills": ["skill3"],
  "experienceLevel": "junior|mid|senior",
  "jobTitle": "detected job title"
}

Rules:
- Extract 15-25 keywords maximum
- Include technical skills, tools, frameworks, methodologies
- Include soft skills only if explicitly mentioned multiple times
- Use exact casing from the JD (e.g. "React.js" not "reactjs")
- No duplicate keywords

Job Description:
${jdText}
`;

module.exports = { buildJDAnalysisPrompt };