import React from 'react';

const VARIANTS = {
  primary: {
    background: 'var(--color-text-primary)',
    color: 'var(--color-background-primary)',
    border: 'none',
  },
  secondary: {
    background: 'transparent',
    color: 'var(--color-text-primary)',
    border: '1px solid var(--color-border-secondary)',
  },
  accent: {
    background: 'var(--color-accent)',
    color: '#fff',
    border: 'none',
  },
  ghost: {
    background: 'transparent',
    color: 'var(--color-text-secondary)',
    border: 'none',
  },
  danger: {
    background: '#FAECE7',
    color: '#993C1D',
    border: 'none',
  },
};

const SIZES = {
  sm: { padding: '5px 12px', fontSize: '12px', borderRadius: '7px' },
  md: { padding: '8px 16px', fontSize: '13px', borderRadius: '9px' },
  lg: { padding: '11px 22px', fontSize: '15px', borderRadius: '11px' },
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  fullWidth = false,
  style = {},
  ...props
}) {
  const variantStyles = VARIANTS[variant] || VARIANTS.primary;
  const sizeStyles = SIZES[size] || SIZES.md;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...variantStyles,
        ...sizeStyles,
        fontFamily: 'var(--font-sans)',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        width: fullWidth ? '100%' : 'auto',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '6px',
        transition: 'opacity 0.15s',
        lineHeight: 1,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}