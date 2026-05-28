const buildCoverLetterPrompt = ({ resume, jd, company, role }) => `
You are an expert career coach and professional writer.

Write a compelling, personalized cover letter for the following candidate applying to ${company} for the role of ${role}.

Guidelines:
- Keep it to 3-4 paragraphs, under 350 words
- Opening: Hook + why this specific company/role
- Middle: 2 strongest achievements from resume, mapped to JD keywords
- Closing: Confident call to action
- Tone: Professional but human — avoid clichés like "I am writing to express my interest"
- Naturally incorporate these keywords from the JD: ${jd ? 'based on provided JD' : 'based on role title'}

Candidate profile:
Name: ${resume.personal?.name}
Summary: ${resume.personal?.summary}
Top experience: ${resume.experience?.slice(0, 2).map(e => `${e.role} at ${e.company}`).join(', ')}
Key skills: ${resume.skills?.join(', ')}

Job Description:
${jd || `Role: ${role} at ${company}`}

Return ONLY the cover letter text, no extra commentary or labels.
`;

module.exports = { buildCoverLetterPrompt };