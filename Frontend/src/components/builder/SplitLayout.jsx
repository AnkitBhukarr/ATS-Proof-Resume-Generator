import React from 'react';
import ResumeForm from './ResumeForm';
import LivePreview from './LivePreview';
import useATSScore from '../../hooks/useATSScore';
import useResumeBuilder from '../../hooks/useResumeBuilder';

export default function SplitLayout() {
  useATSScore();
  const { handleSave, handleDownloadPDF, handleReset, isRewriting } = useResumeBuilder();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 56px)' }}>

      {/* Toolbar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '8px',
        padding: '8px 20px',
        borderBottom: '1px solid var(--color-border-tertiary)',
        background: 'var(--color-background-primary)',
        flexShrink: 0,
      }}>
        {isRewriting && (
          <span style={{
            fontSize: '12px',
            color: 'var(--color-text-tertiary)',
            fontFamily: 'var(--font-sans)',
            marginRight: 'auto',
          }}>
            ✦ AI is working...
          </span>
        )}
        <button onClick={handleReset} style={btn('ghost')}>New</button>
        <button onClick={handleSave} style={btn('secondary')}>Save</button>
        <button onClick={handleDownloadPDF} style={btn('primary')}>⬇ Download PDF</button>
      </div>

      {/* Split panes */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        flex: 1,
        overflow: 'hidden',
      }}>
        {/* Left: Form */}
        <div style={{
          overflowY: 'auto',
          borderRight: '1px solid var(--color-border-tertiary)',
          padding: '2rem',
          background: 'var(--color-background-secondary)',
        }}>
          <ResumeForm />
        </div>

        {/* Right: Live preview */}
        <div style={{
          overflowY: 'auto',
          background: 'var(--color-background-tertiary)',
          padding: '2rem',
          display: 'flex',
          justifyContent: 'center',
        }}>
          <LivePreview />
        </div>
      </div>
    </div>
  );
}

function btn(variant) {
  const base = {
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    fontFamily: 'var(--font-sans)',
    fontWeight: 500,
    cursor: 'pointer',
  };
  if (variant === 'primary') return { ...base, background: 'var(--color-text-primary)', color: 'var(--color-background-primary)', border: 'none' };
  if (variant === 'secondary') return { ...base, background: 'transparent', color: 'var(--color-text-primary)', border: '1px solid var(--color-border-secondary)' };
  return { ...base, background: 'transparent', color: 'var(--color-text-tertiary)', border: 'none' };
}
