import React from 'react';

// Semantic color palette — used only for status badges to add meaning
// while preserving the brutalist B&W identity everywhere else.
const COLORS = {
  active:   { bg: '#fff',    fg: '#000',    border: '1px solid #000' },
  awaiting: { bg: '#92400e', fg: '#fff',    border: '1px solid #92400e' },
  kept:     { bg: '#166534', fg: '#fff',    border: '1px solid #166534' },
  broken:   { bg: '#991b1b', fg: '#fff',    border: '1px solid #991b1b' },
};

export function Status({ value, fonts, t }) {
  const c = COLORS[value] || COLORS.active;
  const label = {
    active:   t('st_active'),
    awaiting: t('st_awaiting'),
    kept:     t('st_kept'),
    broken:   t('st_broken'),
  }[value] || t('st_active');

  return (
    <span style={{
      position: 'relative', display: 'inline-flex', alignItems: 'center',
      padding: '4px 8px 3px',
      background: c.bg, color: c.fg, border: c.border,
      fontFamily: fonts.mono, fontSize: 9, fontWeight: 600,
      letterSpacing: '0.16em', textTransform: 'uppercase',
      lineHeight: 1, whiteSpace: 'nowrap',
    }}>
      {label}
      {value === 'broken' && (
        <span style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
          <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 100 100"
            style={{ position: 'absolute', inset: 0 }}>
            <line x1="0" y1="100" x2="100" y2="0"
              stroke="rgba(255,255,255,0.35)" strokeWidth="2.5"
              vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      )}
    </span>
  );
}
