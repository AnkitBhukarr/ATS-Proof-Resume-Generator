/**
 * Calculate the ATS score for a resume against extracted JD keywords.
 * Scoring weights: skills > bullets > summary > education
 */
function calculateATSScore({ resume, keywords }) {
  if (!keywords || keywords.length === 0) return { score: 0, matched: [], missing: [] };

  const normalize = str => str?.toLowerCase().trim() || '';

  // Build searchable text blobs by section
  const sections = {
    skills:   resume.skills?.join(' ') || '',
    bullets:  resume.experience?.flatMap(e => e.bullets || []).join(' ') || '',
    summary:  resume.personal?.summary || '',
    education: resume.education?.map(e => `${e.degree} ${e.field}`).join(' ') || '',
  };

  const weights = { skills: 3, bullets: 2, summary: 1, education: 0.5 };

  const matched = [];
  const missing = [];
  let totalScore = 0;
  let maxScore = 0;

  keywords.forEach(kw => {
    const kwNorm = normalize(kw);
    let kwScore = 0;
    let kwMax = 0;

    Object.entries(sections).forEach(([section, text]) => {
      const w = weights[section];
      kwMax += w;
      if (normalize(text).includes(kwNorm)) {
        kwScore += w;
      }
    });

    if (kwScore > 0) {
      matched.push(kw);
      totalScore += kwScore / kwMax;
    } else {
      missing.push(kw);
    }
    maxScore += 1;
  });

  const score = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
  return { score, matched, missing };
}

module.exports = { calculateATSScore };