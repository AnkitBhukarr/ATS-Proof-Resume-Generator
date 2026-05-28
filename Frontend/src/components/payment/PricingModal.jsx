import React from 'react';
import CheckoutButton from './CheckoutButton';

export default function PricingModal({ onClose }) {
  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={closeBtnStyle}>×</button>
        <h2 style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, fontSize: '22px', marginTop: 0 }}>
          CareerForge Pro
        </h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px', fontFamily: 'var(--font-sans)' }}>
          Unlock unlimited resumes and premium features
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: '24px 0' }}>
          <PlanCard
            name="Free"
            price="₹0"
            features={['1 resume', 'Basic templates', 'PDF download', 'ATS scoring']}
            current
          />
          <PlanCard
            name="Pro"
            price="₹499/mo"
            features={['Unlimited resumes', 'Premium templates', 'Cover letter generator', 'AI rewrites', 'Priority support']}
            highlighted
          />
        </div>

        <CheckoutButton />
      </div>
    </div>
  );
}

function PlanCard({ name, price, features, current, highlighted }) {
  return (
    <div style={{
      padding: '20px',
      borderRadius: '12px',
      border: highlighted
        ? '2px solid #7F77DD'
        : '1px solid var(--color-border-tertiary)',
      background: highlighted ? '#EEEDFE' : 'var(--color-background-secondary)',
      position: 'relative',
    }}>
      {highlighted && (
        <span style={{
          position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)',
          background: '#7F77DD', color: '#fff', fontSize: '10px', padding: '2px 10px',
          borderRadius: '20px', fontFamily: 'var(--font-sans)', fontWeight: 500,
        }}>
          RECOMMENDED
        </span>
      )}
      <div style={{ fontFamily: 'var(--font-sans)', fontWeight: 500, marginBottom: '4px', color: highlighted ? '#3C3489' : 'var(--color-text-primary)' }}>
        {name}
      </div>
      <div style={{ fontSize: '22px', fontWeight: 700, fontFamily: 'var(--font-sans)', color: highlighted ? '#3C3489' : 'var(--color-text-primary)', marginBottom: '12px' }}>
        {price}
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {features.map(f => (
          <li key={f} style={{ fontSize: '12px', fontFamily: 'var(--font-sans)', color: highlighted ? '#3C3489' : 'var(--color-text-secondary)', display: 'flex', gap: '6px' }}>
            <span>✓</span> {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

const overlayStyle = {
  position: 'fixed', inset: 0,
  background: 'rgba(0,0,0,0.4)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle = {
  background: 'var(--color-background-primary)',
  borderRadius: '16px',
  padding: '32px',
  width: '560px',
  maxWidth: '90vw',
  position: 'relative',
  boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
};

const closeBtnStyle = {
  position: 'absolute', top: '16px', right: '16px',
  background: 'none', border: 'none', fontSize: '20px',
  cursor: 'pointer', color: 'var(--color-text-secondary)',
};