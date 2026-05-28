import React from 'react';

export default function ResumeTemplate({ resume }) {
  const { personal, education, experience, skills, matchedKeywords = [] } = resume;

  const highlight = (text) => {
    if (!matchedKeywords.length || !text) return text;
    const regex = new RegExp(`(${matchedKeywords.join('|')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part)
        ? <mark key={i} style={{ background: '#FFF3CD', padding: '0 2px', borderRadius: '2px' }}>{part}</mark>
        : part
    );
  };

  return (
    <div style={{ fontFamily: 'Georgia, serif', color: '#1a1a1a', lineHeight: 1.5 }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '24px', borderBottom: '2px solid #1a1a1a', paddingBottom: '16px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 700, margin: '0 0 6px', letterSpacing: '-0.5px' }}>
          {personal.name || 'Your Name'}
        </h1>
        <p style={{ fontSize: '12px', color: '#555', margin: 0, fontFamily: 'Arial, sans-serif' }}>
          {[personal.email, personal.phone, personal.location, personal.linkedin]
            .filter(Boolean).join(' · ')}
        </p>
      </div>

      {/* Summary */}
      {personal.summary && (
        <Section title="Summary">
          <p style={{ fontSize: '13px', margin: 0, color: '#333' }}>{highlight(personal.summary)}</p>
        </Section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <Section title="Experience">
          {experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontWeight: 700, fontSize: '14px' }}>{exp.role || 'Role'}</span>
                <span style={{ fontSize: '12px', color: '#666', fontFamily: 'Arial, sans-serif' }}>{exp.period}</span>
              </div>
              <div style={{ fontSize: '13px', color: '#555', marginBottom: '6px', fontStyle: 'italic' }}>
                {exp.company}
              </div>
              <ul style={{ margin: '4px 0 0', paddingLeft: '16px' }}>
                {(exp.bullets || []).filter(b => b.trim()).map((bullet, i) => (
                  <li key={i} style={{ fontSize: '13px', marginBottom: '3px', color: '#333' }}>
                    {highlight(bullet)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <Section title="Education">
          {education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 700, fontSize: '14px' }}>{edu.school || 'Institution'}</span>
                <span style={{ fontSize: '12px', color: '#666', fontFamily: 'Arial, sans-serif' }}>{edu.year}</span>
              </div>
              <div style={{ fontSize: '13px', color: '#555' }}>
                {[edu.degree, edu.field].filter(Boolean).join(', ')}
              </div>
            </div>
          ))}
        </Section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <Section title="Skills">
          <p style={{ fontSize: '13px', margin: 0, color: '#333', lineHeight: 1.7 }}>
            {skills.map((skill, i) => (
              <span key={skill}>
                {matchedKeywords.some(k => k.toLowerCase() === skill.toLowerCase())
                  ? <mark style={{ background: '#FFF3CD', padding: '0 2px', borderRadius: '2px' }}>{skill}</mark>
                  : skill}
                {i < skills.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
        </Section>
      )}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <h2 style={{
        fontSize: '13px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '1.5px',
        borderBottom: '1px solid #ccc',
        paddingBottom: '4px',
        marginBottom: '10px',
        fontFamily: 'Arial, sans-serif',
        color: '#1a1a1a',
      }}>
        {title}
      </h2>
      {children}
    </div>
  );
}