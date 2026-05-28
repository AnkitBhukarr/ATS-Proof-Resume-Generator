/**
 * Converts a resume data object into a fully self-contained HTML string
 * for Puppeteer to snapshot into a pixel-perfect A4 PDF.
 *
 * All styles are inlined — no external fonts or assets, so Puppeteer
 * can render offline without any network requests.
 */
function buildResumeHTML(resume) {
  const { personal = {}, education = [], experience = [], skills = [] } = resume;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <style>
    /* ── Reset ── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    /* ── Page ── */
    html, body {
      width: 210mm;
      font-family: Georgia, 'Times New Roman', Times, serif;
      font-size: 10.5pt;
      line-height: 1.55;
      color: #111;
      background: #fff;
    }

    /* ── Header ── */
    .header {
      text-align: center;
      border-bottom: 2px solid #111;
      padding-bottom: 14px;
      margin-bottom: 18px;
    }
    .header h1 {
      font-size: 24pt;
      font-weight: 700;
      letter-spacing: -0.4px;
      margin-bottom: 5px;
    }
    .header .contact {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9pt;
      color: #444;
    }

    /* ── Section ── */
    .section { margin-bottom: 18px; }
    .section-title {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 8.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.6px;
      border-bottom: 1px solid #bbb;
      padding-bottom: 3px;
      margin-bottom: 10px;
      color: #111;
    }

    /* ── Summary ── */
    .summary p { font-size: 10pt; color: #333; }

    /* ── Experience ── */
    .exp-item { margin-bottom: 13px; }
    .exp-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .exp-role  { font-weight: 700; font-size: 10.5pt; }
    .exp-period {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9pt;
      color: #555;
      white-space: nowrap;
    }
    .exp-company {
      font-family: Arial, Helvetica, sans-serif;
      font-style: italic;
      font-size: 9.5pt;
      color: #555;
      margin: 2px 0 5px;
    }
    ul { margin-left: 18px; }
    li { font-size: 10pt; margin-bottom: 2px; color: #222; }

    /* ── Education ── */
    .edu-item { margin-bottom: 10px; }
    .edu-school { font-weight: 700; font-size: 10.5pt; }
    .edu-degree {
      font-family: Arial, Helvetica, sans-serif;
      font-size: 9.5pt;
      color: #555;
      margin-top: 1px;
    }

    /* ── Skills ── */
    .skills-list {
      font-size: 10pt;
      color: #222;
      line-height: 1.9;
    }

    /* ── Page break safety ── */
    .exp-item, .edu-item { page-break-inside: avoid; }
  </style>
</head>
<body>

  <!-- Header -->
  <div class="header">
    <h1>${esc(personal.name)}</h1>
    <div class="contact">
      ${[personal.email, personal.phone, personal.location, personal.linkedin]
        .filter(Boolean).map(esc).join(' &nbsp;·&nbsp; ')}
    </div>
  </div>

  ${personal.summary ? `
  <!-- Summary -->
  <div class="section summary">
    <div class="section-title">Summary</div>
    <p>${esc(personal.summary)}</p>
  </div>` : ''}

  ${experience.length ? `
  <!-- Experience -->
  <div class="section">
    <div class="section-title">Experience</div>
    ${experience.map(exp => `
      <div class="exp-item">
        <div class="exp-row">
          <span class="exp-role">${esc(exp.role)}</span>
          <span class="exp-period">${esc(exp.period)}</span>
        </div>
        <div class="exp-company">${esc(exp.company)}</div>
        ${(exp.bullets || []).filter(b => b.trim()).length ? `
        <ul>
          ${(exp.bullets || []).filter(b => b.trim()).map(b => `<li>${esc(b)}</li>`).join('\n          ')}
        </ul>` : ''}
      </div>
    `).join('')}
  </div>` : ''}

  ${education.length ? `
  <!-- Education -->
  <div class="section">
    <div class="section-title">Education</div>
    ${education.map(edu => `
      <div class="edu-item">
        <div class="exp-row">
          <span class="edu-school">${esc(edu.school)}</span>
          <span class="exp-period">${esc(edu.year)}</span>
        </div>
        <div class="edu-degree">${[edu.degree, edu.field].filter(Boolean).map(esc).join(', ')}</div>
      </div>
    `).join('')}
  </div>` : ''}

  ${skills.length ? `
  <!-- Skills -->
  <div class="section">
    <div class="section-title">Skills</div>
    <div class="skills-list">${skills.map(esc).join(' &nbsp;·&nbsp; ')}</div>
  </div>` : ''}

</body>
</html>`;
}

/** HTML-escape a string to prevent XSS in the generated PDF. */
function esc(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

module.exports = { buildResumeHTML };