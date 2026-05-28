/**
 * Convert a resume data object to a fully self-contained HTML string
 * for Puppeteer to snapshot into a PDF.
 */
function buildResumeHTML(resume) {
  const { personal, education, experience, skills } = resume;

  const experienceHTML = (experience || []).map(exp => `
    <div class="exp-item">
      <div class="exp-header">
        <span class="exp-role">${escape(exp.role)}</span>
        <span class="exp-period">${escape(exp.period)}</span>
      </div>
      <div class="exp-company">${escape(exp.company)}</div>
      <ul>
        ${(exp.bullets || []).filter(b => b.trim()).map(b => `<li>${escape(b)}</li>`).join('')}
      </ul>
    </div>
  `).join('');

  const educationHTML = (education || []).map(edu => `
    <div class="edu-item">
      <div class="exp-header">
        <span class="exp-role">${escape(edu.school)}</span>
        <span class="exp-period">${escape(edu.year)}</span>
      </div>
      <div class="exp-company">${[edu.degree, edu.field].filter(Boolean).map(escape).join(', ')}</div>
    </div>
  `).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 11pt;
    line-height: 1.5;
    color: #1a1a1a;
  }
  .header { text-align: center; border-bottom: 2px solid #1a1a1a; padding-bottom: 12px; margin-bottom: 16px; }
  .header h1 { font-size: 22pt; font-weight: 700; letter-spacing: -0.3px; }
  .header .contact { font-size: 9pt; color: #555; font-family: Arial, sans-serif; margin-top: 4px; }
  .section { margin-bottom: 16px; }
  .section-title {
    font-size: 9pt; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;
    border-bottom: 1px solid #ccc; padding-bottom: 3px; margin-bottom: 8px;
    font-family: Arial, sans-serif;
  }
  .exp-item { margin-bottom: 12px; }
  .exp-header { display: flex; justify-content: space-between; }
  .exp-role { font-weight: 700; font-size: 11pt; }
  .exp-period { font-size: 9pt; color: #666; font-family: Arial, sans-serif; }
  .exp-company { font-style: italic; font-size: 10pt; color: #555; margin-bottom: 4px; }
  ul { margin-left: 16px; }
  li { font-size: 10pt; margin-bottom: 2px; }
  .summary p { font-size: 10pt; }
  .skills-list { font-size: 10pt; line-height: 1.8; }
</style>
</head>
<body>
  <div class="header">
    <h1>${escape(personal?.name || '')}</h1>
    <div class="contact">
      ${[personal?.email, personal?.phone, personal?.location, personal?.linkedin].filter(Boolean).map(escape).join(' · ')}
    </div>
  </div>

  ${personal?.summary ? `
  <div class="section summary">
    <div class="section-title">Summary</div>
    <p>${escape(personal.summary)}</p>
  </div>` : ''}

  ${experience?.length ? `
  <div class="section">
    <div class="section-title">Experience</div>
    ${experienceHTML}
  </div>` : ''}

  ${education?.length ? `
  <div class="section">
    <div class="section-title">Education</div>
    ${educationHTML}
  </div>` : ''}

  ${skills?.length ? `
  <div class="section">
    <div class="section-title">Skills</div>
    <div class="skills-list">${skills.map(escape).join(' · ')}</div>
  </div>` : ''}
</body>
</html>`;
}

function escape(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = { buildResumeHTML };