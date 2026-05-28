import React, { useEffect } from 'react';

export default function Modal({ children, onClose, title, width = '520px' }) {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div
        style={{ ...modalStyle, width, maxWidth: '90vw' }}
        onClick={e => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        {title && (
          <div style={headerStyle}>
            <h2 style={titleStyle}>{title}</h2>
            <button onClick={onClose} style={closeBtnStyle} aria-label="Close">×</button>
          </div>
        )}

        {/* If no title, still show close */}
        {!title && (
          <button onClick={onClose} style={{ ...closeBtnStyle, position: 'absolute', top: '16px', right: '16px' }}>
            ×
          </button>
        )}

        <div style={{ padding: title ? '0 24px 24px' : '24px' }}>
          {children}
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.4)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
  backdropFilter: 'blur(2px)',
};

const modalStyle = {
  background: 'var(--color-background-primary)',
  borderRadius: '16px',
  border: '1px solid var(--color-border-tertiary)',
  boxShadow: '0 24px 64px rgba(0,0,0,0.16)',
  position: 'relative',
  maxHeight: '90vh',
  overflowY: 'auto',
};

const headerStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '20px 24px 16px',
  borderBottom: '1px solid var(--color-border-tertiary)',
  marginBottom: '16px',
};

const titleStyle = {
  fontSize: '16px',
  fontWeight: 500,
  fontFamily: 'var(--font-sans)',
  color: 'var(--color-text-primary)',
  margin: 0,
};

const closeBtnStyle = {
  background: 'none',
  border: 'none',
  fontSize: '22px',
  color: 'var(--color-text-tertiary)',
  cursor: 'pointer',
  lineHeight: 1,
  padding: '2px 6px',
  borderRadius: '6px',
};