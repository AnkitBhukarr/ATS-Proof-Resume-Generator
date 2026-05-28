import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { generateCoverLetter } from '../../services/api';

export default function CoverLetterGenerator() {
  const { current, jdText } = useSelector(s => s.resume);
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const { coverLetter } = await generateCoverLetter({
        resume: current,
        jd: jdText,
        company,
        role,
      });
      setOutput(coverLetter);
    } catch (e) {
      alert('Generation failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output);
  };

  return (
    <div style={{
      border: '1px solid var(--color-border-tertiary)',
      borderRadius: '12px',
      padding: '20px',
      background: 'var(--color-background-primary)',
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
        <label style={labelWrapStyle}>
          <span style={labelStyle}>Company name</span>
          <input
            value={company}
            onChange={e => setCompany(e.target.value)}
            placeholder="Google, Zaalima Dev..."
            style={inputStyle}
          />
        </label>
        <label style={labelWrapStyle}>
          <span style={labelStyle}>Role applying for</span>
          <input
            value={role}
            onChange={e => setRole(e.target.value)}
            placeholder="Frontend Engineer"
            style={inputStyle}
          />
        </label>
      </div>

      <button onClick={handleGenerate} disabled={loading || !company || !role} style={generateBtnStyle}>
        {loading ? '✦ Generating...' : '✦ Generate cover letter'}
      </button>

      {output && (
        <div style={{ marginTop: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
            <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}>
              Generated cover letter
            </span>
            <button onClick={handleCopy} style={copyBtnStyle}>Copy</button>
          </div>
          <textarea
            value={output}
            onChange={e => setOutput(e.target.value)}
            rows={14}
            style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.7 }}
          />
        </div>
      )}
    </div>
  );
}

const labelWrapStyle = { display: 'flex', flexDirection: 'column', gap: '4px' };
const labelStyle = { fontSize: '11px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-sans)', textTransform: 'uppercase', letterSpacing: '0.06em' };
const inputStyle = { padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--color-border-secondary)', background: 'var(--color-background-secondary)', color: 'var(--color-text-primary)', fontSize: '13px', fontFamily: 'var(--font-sans)', outline: 'none', width: '100%', boxSizing: 'border-box' };
const generateBtnStyle = { padding: '10px 20px', borderRadius: '10px', border: 'none', background: '#534AB7', color: '#fff', fontSize: '14px', fontWeight: 500, cursor: 'pointer', fontFamily: 'var(--font-sans)', width: '100%' };
const copyBtnStyle = { padding: '4px 12px', borderRadius: '6px', border: '1px solid var(--color-border-secondary)', background: 'transparent', color: 'var(--color-text-secondary)', fontSize: '11px', cursor: 'pointer', fontFamily: 'var(--font-sans)' };