import React from 'react';
import { useSelector } from 'react-redux';

export default function ATSScoreCard() {
  const { current } = useSelector(s => s.resume);
  const { atsScore, matchedKeywords } = current;

  if (!atsScore) return null;

  const color = atsScore >= 75 ? '#1D9E75' : atsScore >= 50 ? '#BA7517' : '#A32D2D';
  const label = atsScore >= 75 ? 'Strong match' : atsScore >= 50 ? 'Moderate match' : 'Low match';

  return (
    <div style={{
      background: 'var(--color-background-primary)',
      border: '1px solid var(--color-border-secondary)',
      borderRadius: '12px',
      padding: '16px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      marginBottom: '12px',
    }}>
      {/* Score ring */}
      <div style={{ position: 'relative', width: '56px', height: '56px', flexShrink: 0 }}>
        <svg viewBox="0 0 56 56" width="56" height="56">
          <circle cx="28" cy="28" r="23" fill="none" stroke="var(--color-border-tertiary)" strokeWidth="4" />
          <circle
            cx="28" cy="28" r="23"
            fill="none"
            stroke={color}
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 23}`}
            strokeDashoffset={`${2 * Math.PI * 23 * (1 - atsScore / 100)}`}
            transform="rotate(-90 28 28)"
            style={{ transition: 'stroke-dashoffset 0.6s ease' }}
          />
        </svg>
        <span style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '13px', fontWeight: 500,
          color: 'var(--color-text-primary)',
          fontFamily: 'var(--font-sans)',
        }}>
          {atsScore}%
        </span>
      </div>

      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 500, fontSize: '14px', color, fontFamily: 'var(--font-sans)' }}>
          {label}
        </div>
        <div style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-sans)', marginTop: '2px' }}>
          {matchedKeywords.length} keyword{matchedKeywords.length !== 1 ? 's' : ''} matched
        </div>
        {matchedKeywords.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '6px' }}>
            {matchedKeywords.slice(0, 6).map(kw => (
              <span key={kw} style={{
                fontSize: '10px',
                padding: '2px 7px',
                borderRadius: '20px',
                background: '#E1F5EE',
                color: '#085041',
                fontFamily: 'var(--font-sans)',
              }}>
                {kw}
              </span>
            ))}
            {matchedKeywords.length > 6 && (
              <span style={{ fontSize: '10px', color: 'var(--color-text-tertiary)', fontFamily: 'var(--font-sans)', padding: '2px 4px' }}>
                +{matchedKeywords.length - 6} more
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}