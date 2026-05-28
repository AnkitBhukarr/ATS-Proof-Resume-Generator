const puppeteer = require('puppeteer');
const { buildResumeHTML } = require('./resumeHTMLBuilder');

/**
 * Render a resume object to a pixel-perfect PDF using headless Chrome.
 * @param {object} resume - The resume data object
 * @returns {Buffer} - PDF binary buffer
 */
async function renderResumePDF(resume) {
  const html = buildResumeHTML(resume);

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', right: '20mm', bottom: '20mm', left: '20mm' },
    });

    return pdf;
  } finally {
    await browser.close();
  }
}

module.exports = { renderResumePDF };