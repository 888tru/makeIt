import React from 'react';

export function Button({ children, onClick, variant = 'primary', fonts, disabled, style = {}, full = true, type = 'button' }) {
  const base = {
    fontFamily: fonts.display, fontSize: 14, fontWeight: 700,
    letterSpacing: '0.08em', textTransform: 'uppercase',
    padding: '18px 20px', border: '1px solid #000',
    cursor: disabled ? 'not-allowed' : 'pointer',
    width: full ? '100%' : 'auto', textAlign: 'center',
    transition: 'background .12s, color .12s',
    opacity: disabled ? 0.4 : 1, lineHeight: 1,
    boxSizing: 'border-box',
  };
  const variants = {
    primary:   { background: '#000', color: '#fff' },
    secondary: { background: '#fff', color: '#000' },
    ghost:     { background: '#fff', color: '#000', border: 'none' },
  };
  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      style={{ ...base, ...variants[variant], ...style }}
      onMouseEnter={(e) => {
        if (disabled) return;
        if (variant === 'primary')   e.currentTarget.style.background = '#222';
        if (variant === 'secondary') { e.currentTarget.style.background = '#000'; e.currentTarget.style.color = '#fff'; }
      }}
      onMouseLeave={(e) => {
        if (disabled) return;
        if (variant === 'primary')   e.currentTarget.style.background = '#000';
        if (variant === 'secondary') { e.currentTarget.style.background = '#fff'; e.currentTarget.style.color = '#000'; }
      }}
    >{children}</button>
  );
}
