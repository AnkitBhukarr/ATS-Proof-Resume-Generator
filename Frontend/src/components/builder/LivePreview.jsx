import React from 'react';
import { useSelector } from 'react-redux';
import ResumeTemplate from '../resume/ResumeTemplate';
import ATSScoreCard from '../ai/ATSScoreCard';

export default function LivePreview() {
  const { current } = useSelector(s => s.resume);

  return (
    <div style={{ width: '100%', maxWidth: '700px' }}>
      <ATSScoreCard />
      <div
        id="resume-preview"
        style={{
          background: '#fff',
          boxShadow: '0 4px 24px rgba(0,0,0,0.10)',
          borderRadius: '4px',
          padding: '48px 56px',
          marginTop: '1rem',
          minHeight: '1000px',
          color: '#1a1a1a',
          fontFamily: 'Georgia, serif',
        }}
      >
        <ResumeTemplate resume={current} />
      </div>
    </div>
  );
}