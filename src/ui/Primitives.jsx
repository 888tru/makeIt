import React from 'react';

export function Kicker({ children, fonts, style = {} }) {
  return (
    <div style={{
      fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
      letterSpacing: '0.14em', textTransform: 'uppercase', color: '#000',
      ...style,
    }}>{children}</div>
  );
}

export function BigTitle({ children, fonts, size = 36, style = {} }) {
  return (
    <h1 style={{
      fontFamily: fonts.display, fontSize: size, fontWeight: 800,
      letterSpacing: '-0.02em', lineHeight: 0.95, margin: 0,
      color: '#000', textWrap: 'balance',
      ...style,
    }}>{children}</h1>
  );
}

export function Hr({ style = {} }) {
  return <div style={{ height: 1, background: '#000', width: '100%', ...style }} />;
}

export function Label({ children, fonts, style = {} }) {
  return (
    <div style={{
      fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
      letterSpacing: '0.14em', textTransform: 'uppercase',
      color: '#000', marginBottom: 6,
      ...style,
    }}>{children}</div>
  );
}
