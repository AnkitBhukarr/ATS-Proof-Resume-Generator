import React from 'react';
import { useSelector } from 'react-redux';

export default function KeywordHighlighter() {
  const { extractedKeywords, current } = useSelector(s => s.resume);

  if (!extractedKeywords.length) return null;

  const allText = [
    current.personal.summary,
    ...current.experience.flatMap(e => e.bullets),
    ...current.skills,
  ].join(' ').toLowerCase();

  const matched = extractedKeywords.filter(kw => allText.includes(kw.toLowerCase()));
  const missing = extractedKeywords.filter(kw => !allText.includes(kw.toLowerCase()));

  return (
    <div style={{ marginTop: '12px' }}>
      {matched.length > 0 && (
        <div style={{ marginBottom: '10px' }}>
          <p style={sectionLabel('#085041')}>✓ Matched ({matched.length})</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {matched.map(kw => (
              <span key={kw} style={pill('#E1F5EE', '#085041')}>{kw}</span>
            ))}
          </div>
        </div>
      )}
      {missing.length > 0 && (
        <div>
          <p style={sectionLabel('#993C1D')}>✗ Missing ({missing.length})</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
            {missing.map(kw => (
              <span key={kw} style={pill('#FAECE7', '#993C1D')}>{kw}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const sectionLabel = (color) => ({
  fontSize: '11px',
  fontWeight: 500,
  color,
  fontFamily: 'var(--font-sans)',
  marginBottom: '5px',
  marginTop: 0,
});

const pill = (bg, color) => ({
  display: 'inline-block',
  padding: '3px 9px',
  borderRadius: '20px',
  background: bg,
  color,
  fontSize: '11px',
  fontFamily: 'var(--font-sans)',
});