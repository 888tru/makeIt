import React from 'react';
import { Label } from './Primitives.jsx';

export function Field({ value, onChange, onBlur, placeholder, type = 'text', fonts, label, hint, error, autoFocus, multiline = false }) {
  const Tag = multiline ? 'textarea' : 'input';
  const hasError = Boolean(error);
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {label && <Label fonts={fonts}>{label}</Label>}
      <Tag
        type={type}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        placeholder={placeholder}
        autoFocus={autoFocus}
        rows={multiline ? 3 : undefined}
        style={{
          border: 'none', borderBottom: `1px solid ${hasError ? '#991b1b' : '#000'}`,
          background: 'transparent', padding: '8px 0',
          fontFamily: fonts.body, fontSize: 18, fontWeight: 500,
          color: '#000', outline: 'none',
          width: '100%', boxSizing: 'border-box',
          resize: 'none', letterSpacing: '-0.01em',
        }}
      />
      {hasError && (
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, color: '#991b1b',
          letterSpacing: '0.06em', marginTop: 5, lineHeight: 1.4,
        }}>{error}</div>
      )}
      {!hasError && hint && (
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, color: '#666',
          letterSpacing: '0.06em', marginTop: 6, lineHeight: 1.4,
        }}>{hint}</div>
      )}
    </div>
  );
}
