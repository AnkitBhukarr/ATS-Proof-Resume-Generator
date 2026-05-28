import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { loadResume } from '../../store/resumeSlice';
import ResumeCard from './ResumeCard';
import CoverLetterGenerator from './CoverLetterGenerator';

export default function UserDashboard() {
  const dispatch = useDispatch();
  const { saved } = useSelector(s => s.resume);
  const { profile, plan } = useSelector(s => s.user);

  return (
    <div style={{ maxWidth: '960px', margin: '0 auto', padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '22px', margin: 0 }}>
            My resumes
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)', margin: '4px 0 0' }}>
            {profile?.name || 'Welcome'} · {plan === 'pro' ? '⚡ Pro' : 'Free plan'}
          </p>
        </div>
        <a href="/builder" style={newBtnStyle}>+ New resume</a>
      </div>

      {saved.length === 0 ? (
        <div style={emptyState}>
          <p style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-text-tertiary)' }}>
            No saved resumes yet. Start building one!
          </p>
          <a href="/builder" style={newBtnStyle}>Create my first resume</a>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {saved.map((resume, i) => (
            <ResumeCard
              key={i}
              resume={resume}
              onLoad={() => dispatch(loadResume(resume))}
            />
          ))}
        </div>
      )}

      {plan === 'pro' && (
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '18px', marginBottom: '1rem' }}>
            Cover letter generator
          </h2>
          <CoverLetterGenerator />
        </div>
      )}
    </div>
  );
}

const newBtnStyle = {
  padding: '9px 18px',
  borderRadius: '9px',
  background: 'var(--color-text-primary)',
  color: 'var(--color-background-primary)',
  fontSize: '13px',
  fontFamily: 'var(--font-sans)',
  textDecoration: 'none',
  fontWeight: 500,
  display: 'inline-block',
};

const emptyState = {
  textAlign: 'center',
  padding: '60px 20px',
  border: '1px dashed var(--color-border-secondary)',
  borderRadius: '12px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '16px',
};