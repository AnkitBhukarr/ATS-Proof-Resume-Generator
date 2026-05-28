import React from 'react';
import { downloadPDF } from '../../services/api';

export default function ResumeCard({ resume, onLoad }) {
  const savedDate = resume.savedAt
    ? new Date(resume.savedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Unsaved';

  const handleDownload = async () => {
    try {
      await downloadPDF(resume);
    } catch (e) {
      alert('PDF download failed. Please try again.');
    }
  };

  return (
    <div style={cardStyle}>
      {/* ATS badge */}
      {resume.atsScore > 0 && (
        <span style={atsBadgeStyle(resume.atsScore)}>
          ATS {resume.atsScore}%
        </span>
      )}

      <h3 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '16px', margin: '0 0 4px' }}>
        {resume.personal?.name || 'Untitled resume'}
      </h3>
      <p style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-sans)', margin: '0 0 16px' }}>
        Saved {savedDate}
      </p>

      <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)', marginBottom: '16px' }}>
        {resume.experience?.length || 0} experience · {resume.education?.length || 0} education
      </div>

      <div style={{ display: 'flex', gap: '8px' }}>
        <button onClick={onLoad} style={editBtnStyle}>Edit</button>
        <button onClick={handleDownload} style={dlBtnStyle}>⬇ PDF</button>
      </div>
    </div>
  );
}

function atsBadgeStyle(score) {
  const color = score >= 75 ? '#1D9E75' : score >= 50 ? '#BA7517' : '#A32D2D';
  const bg = score >= 75 ? '#E1F5EE' : score >= 50 ? '#FAEEDA' : '#FAECE7';
  return {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: '20px',
    fontSize: '10px',
    fontWeight: 500,
    fontFamily: 'var(--font-sans)',
    background: bg,
    color,
    marginBottom: '8px',
  };
}

const cardStyle = {
  padding: '20px',
  borderRadius: '12px',
  border: '1px solid var(--color-border-tertiary)',
  background: 'var(--color-background-primary)',
  transition: 'box-shadow 0.15s',
  cursor: 'default',
};

const editBtnStyle = {
  flex: 1,
  padding: '7px',
  borderRadius: '8px',
  border: '1px solid var(--color-border-secondary)',
  background: 'transparent',
  color: 'var(--color-text-primary)',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const dlBtnStyle = {
  flex: 1,
  padding: '7px',
  borderRadius: '8px',
  border: 'none',
  background: 'var(--color-text-primary)',
  color: 'var(--color-background-primary)',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};