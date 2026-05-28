import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useLocation } from 'react-router-dom';
import { logout } from '../../store/userSlice';
import { saveResume } from '../../store/resumeSlice';
import PricingModal from '../payment/PricingModal';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { profile, plan, token } = useSelector(s => s.user);
  const [showPricing, setShowPricing] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('cf_session');
    dispatch(logout());
    navigate('/login');
  };

  const handleSave = () => {
    dispatch(saveResume());
  };

  const isBuilder = location.pathname === '/builder';

  if (!token) return null;

  return (
    <>
      <nav style={navStyle}>
        {/* Logo */}
        <div
          onClick={() => navigate('/dashboard')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <span style={logoStyle}>CareerForge</span>
          <span style={proBadgeStyle(plan)}>
            {plan === 'pro' ? '⚡ Pro' : 'Free'}
          </span>
        </div>

        {/* Center nav links */}
        <div style={{ display: 'flex', gap: '4px' }}>
          <NavLink to="/builder" current={location.pathname} label="Builder" navigate={navigate} />
          <NavLink to="/dashboard" current={location.pathname} label="Dashboard" navigate={navigate} />
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {isBuilder && (
            <button onClick={handleSave} style={ghostBtnStyle}>
              Save
            </button>
          )}
          {plan === 'free' && (
            <button onClick={() => setShowPricing(true)} style={upgradeBtnStyle}>
              ⚡ Upgrade
            </button>
          )}
          <div style={avatarStyle} title={profile?.email}>
            {profile?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <button onClick={handleLogout} style={ghostBtnStyle}>
            Logout
          </button>
        </div>
      </nav>

      {showPricing && <PricingModal onClose={() => setShowPricing(false)} />}
    </>
  );
}

function NavLink({ to, current, label, navigate }) {
  const active = current === to;
  return (
    <button
      onClick={() => navigate(to)}
      style={{
        padding: '6px 14px',
        borderRadius: '8px',
        border: 'none',
        background: active ? 'var(--color-background-secondary)' : 'transparent',
        color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
        fontSize: '13px',
        cursor: 'pointer',
        fontFamily: 'var(--font-sans)',
        fontWeight: active ? 500 : 400,
      }}
    >
      {label}
    </button>
  );
}

const navStyle = {
  height: '56px',
  borderBottom: '1px solid var(--color-border-tertiary)',
  background: 'var(--color-background-primary)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0 24px',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const logoStyle = {
  fontSize: '16px',
  fontWeight: 600,
  fontFamily: 'var(--font-sans)',
  color: 'var(--color-text-primary)',
  letterSpacing: '-0.3px',
};

const proBadgeStyle = (plan) => ({
  fontSize: '10px',
  padding: '2px 8px',
  borderRadius: '20px',
  background: plan === 'pro' ? '#EEEDFE' : 'var(--color-background-secondary)',
  color: plan === 'pro' ? '#534AB7' : 'var(--color-text-tertiary)',
  fontFamily: 'var(--font-sans)',
  fontWeight: 500,
});

const ghostBtnStyle = {
  padding: '6px 12px',
  borderRadius: '8px',
  border: '1px solid var(--color-border-secondary)',
  background: 'transparent',
  color: 'var(--color-text-secondary)',
  fontSize: '13px',
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const upgradeBtnStyle = {
  padding: '6px 14px',
  borderRadius: '8px',
  border: 'none',
  background: 'var(--color-accent)',
  color: '#fff',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const avatarStyle = {
  width: '30px',
  height: '30px',
  borderRadius: '50%',
  background: 'var(--color-accent)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '13px',
  fontWeight: 600,
  fontFamily: 'var(--font-sans)',
  flexShrink: 0,
};