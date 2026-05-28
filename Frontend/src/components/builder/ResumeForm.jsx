import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  updatePersonal, addEducation, addExperience, setSkills,
} from '../../store/resumeSlice';
import SectionEditor from './SectionEditor';
import MagicButton from '../ai/MagicButton';

const TABS = ['Personal', 'Education', 'Experience', 'Skills', 'JD Match'];

export default function ResumeForm() {
  const dispatch = useDispatch();
  const { current, jdText } = useSelector(s => s.resume);
  const [activeTab, setActiveTab] = useState('Personal');

  return (
    <div>
      {/* Tab nav */}
      <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        {TABS.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '6px 14px',
              borderRadius: '20px',
              border: '1px solid var(--color-border-secondary)',
              background: activeTab === tab ? 'var(--color-text-primary)' : 'transparent',
              color: activeTab === tab ? 'var(--color-background-primary)' : 'var(--color-text-secondary)',
              fontSize: '13px',
              cursor: 'pointer',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === 'Personal' && (
        <PersonalForm data={current.personal} onChange={vals => dispatch(updatePersonal(vals))} />
      )}
      {activeTab === 'Education' && (
        <SectionEditor
          section="education"
          items={current.education}
          onAdd={() => dispatch(addEducation({ school: '', degree: '', year: '' }))}
        />
      )}
      {activeTab === 'Experience' && (
        <SectionEditor
          section="experience"
          items={current.experience}
          onAdd={() => dispatch(addExperience({ company: '', role: '', period: '' }))}
        />
      )}
      {activeTab === 'Skills' && (
        <SkillsForm
          skills={current.skills}
          onChange={skills => dispatch(setSkills(skills))}
        />
      )}
      {activeTab === 'JD Match' && <JDMatchPanel />}
    </div>
  );
}

function PersonalForm({ data, onChange }) {
  const fields = [
    { key: 'name', label: 'Full name', placeholder: 'Jane Doe' },
    { key: 'email', label: 'Email', placeholder: 'jane@example.com' },
    { key: 'phone', label: 'Phone', placeholder: '+91 98765 43210' },
    { key: 'location', label: 'Location', placeholder: 'Jaipur, Rajasthan' },
    { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'linkedin.com/in/janedoe' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {fields.map(f => (
        <label key={f.key} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}>
            {f.label}
          </span>
          <input
            value={data[f.key] || ''}
            placeholder={f.placeholder}
            onChange={e => onChange({ [f.key]: e.target.value })}
            style={inputStyle}
          />
        </label>
      ))}
      <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}>
          Professional summary
        </span>
        <textarea
          value={data.summary || ''}
          rows={4}
          onChange={e => onChange({ summary: e.target.value })}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </label>
    </div>
  );
}

function SkillsForm({ skills, onChange }) {
  const [input, setInput] = useState('');

  const add = () => {
    const trimmed = input.trim();
    if (trimmed && !skills.includes(trimmed)) {
      onChange([...skills, trimmed]);
      setInput('');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
        <input
          value={input}
          placeholder="Add a skill (e.g. React, Python...)"
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && add()}
          style={{ ...inputStyle, flex: 1 }}
        />
        <button onClick={add} style={btnStyle}>Add</button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {skills.map(skill => (
          <span key={skill} style={pillStyle}>
            {skill}
            <button
              onClick={() => onChange(skills.filter(s => s !== skill))}
              style={{ background: 'none', border: 'none', cursor: 'pointer', marginLeft: '4px', color: 'inherit' }}
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}

function JDMatchPanel() {
  const dispatch = useDispatch();
  const { jdText, extractedKeywords } = useSelector(s => s.resume);
  const { setJdText } = require('../../store/resumeSlice');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <label style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
        <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)' }}>
          Paste job description
        </span>
        <textarea
          value={jdText}
          rows={8}
          placeholder="Paste the full job description here..."
          onChange={e => dispatch({ type: 'resume/setJdText', payload: e.target.value })}
          style={{ ...inputStyle, resize: 'vertical' }}
        />
      </label>
      <MagicButton mode="analyze" />
      {extractedKeywords.length > 0 && (
        <div>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '8px' }}>
            Extracted keywords
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {extractedKeywords.map(kw => (
              <span key={kw} style={{ ...pillStyle, background: '#E1F5EE', color: '#085041' }}>{kw}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

const inputStyle = {
  padding: '8px 12px',
  borderRadius: '8px',
  border: '1px solid var(--color-border-secondary)',
  background: 'var(--color-background-primary)',
  color: 'var(--color-text-primary)',
  fontSize: '14px',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  width: '100%',
  boxSizing: 'border-box',
};

const btnStyle = {
  padding: '8px 16px',
  borderRadius: '8px',
  border: 'none',
  background: 'var(--color-text-primary)',
  color: 'var(--color-background-primary)',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
  whiteSpace: 'nowrap',
};

const pillStyle = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 10px',
  borderRadius: '20px',
  background: 'var(--color-background-secondary)',
  border: '1px solid var(--color-border-tertiary)',
  fontSize: '12px',
  color: 'var(--color-text-secondary)',
  fontFamily: 'var(--font-sans)',
};