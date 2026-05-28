import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { setUser } from '../../store/userSlice';
import { loginUser, registerUser } from '../../services/api';

export default function AuthPage({ mode }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isLogin = mode === 'login';

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm(f => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async () => {
    setError('');
    if (!form.email || !form.password || (!isLogin && !form.name)) {
      return setError('Please fill in all fields.');
    }
    setLoading(true);
    try {
      const data = isLogin
        ? await loginUser(form.email, form.password)
        : await registerUser(form.name, form.email, form.password);

      // Persist session
      localStorage.setItem('cf_session', JSON.stringify(data));
      dispatch(setUser(data));
      navigate('/builder');
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSubmit();
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h1 style={logoStyle}>CareerForge Pro</h1>
          <p style={{ fontSize: '13px', color: 'var(--color-text-tertiary)', marginTop: '4px' }}>
            {isLogin ? 'Sign in to your account' : 'Create your free account'}
          </p>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {!isLogin && (
            <Field
              label="Full name"
              type="text"
              value={form.name}
              onChange={set('name')}
              placeholder="Jane Doe"
              onKeyDown={handleKeyDown}
            />
          )}
          <Field
            label="Email"
            type="email"
            value={form.email}
            onChange={set('email')}
            placeholder="jane@example.com"
            onKeyDown={handleKeyDown}
          />
          <Field
            label="Password"
            type="password"
            value={form.password}
            onChange={set('password')}
            placeholder="••••••••"
            onKeyDown={handleKeyDown}
          />
        </div>

        {/* Error */}
        {error && (
          <div style={errorStyle}>{error}</div>
        )}

        {/* Submit */}
        <button onClick={handleSubmit} disabled={loading} style={submitBtnStyle}>
          {loading ? 'Please wait...' : isLogin ? 'Sign in' : 'Create account'}
        </button>

        {/* Toggle */}
        <p style={{ textAlign: 'center', fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '16px' }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <Link to={isLogin ? '/register' : '/login'} style={{ color: 'var(--color-accent)', fontWeight: 500 }}>
            {isLogin ? 'Sign up free' : 'Sign in'}
          </Link>
        </p>

        {/* Free plan note */}
        {!isLogin && (
          <p style={{ textAlign: 'center', fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '12px' }}>
            Free plan includes 1 resume + full ATS scoring. No credit card required.
          </p>
        )}
      </div>
    </div>
  );
}

function Field({ label, type, value, onChange, placeholder, onKeyDown }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
      <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', fontFamily: 'var(--font-sans)', fontWeight: 500 }}>
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        onKeyDown={onKeyDown}
        style={inputStyle}
      />
    </label>
  );
}

const pageStyle = {
  minHeight: 'calc(100vh - 56px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'var(--color-background-secondary)',
  padding: '2rem',
};

const cardStyle = {
  width: '100%',
  maxWidth: '400px',
  background: 'var(--color-background-primary)',
  borderRadius: '16px',
  padding: '36px 32px',
  border: '1px solid var(--color-border-tertiary)',
  boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
};

const logoStyle = {
  fontSize: '22px',
  fontWeight: 700,
  fontFamily: 'var(--font-sans)',
  color: 'var(--color-text-primary)',
  letterSpacing: '-0.5px',
};

const inputStyle = {
  padding: '9px 12px',
  borderRadius: '9px',
  border: '1px solid var(--color-border-secondary)',
  background: 'var(--color-background-secondary)',
  color: 'var(--color-text-primary)',
  fontSize: '14px',
  fontFamily: 'var(--font-sans)',
  outline: 'none',
  width: '100%',
  transition: 'border-color 0.15s',
};

const submitBtnStyle = {
  marginTop: '20px',
  width: '100%',
  padding: '11px',
  borderRadius: '10px',
  border: 'none',
  background: 'var(--color-text-primary)',
  color: 'var(--color-background-primary)',
  fontSize: '14px',
  fontWeight: 500,
  cursor: 'pointer',
  fontFamily: 'var(--font-sans)',
};

const errorStyle = {
  marginTop: '12px',
  padding: '10px 14px',
  borderRadius: '8px',
  background: '#FAECE7',
  color: '#993C1D',
  fontSize: '13px',
  fontFamily: 'var(--font-sans)',
};