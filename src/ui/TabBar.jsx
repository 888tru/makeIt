import React from 'react';

export function TabBar({ value, onChange, fonts, t }) {
  const items = [
    { id: 'home',    label: t('nav_home') },
    { id: 'stats',   label: t('nav_stats') },
    { id: 'profile', label: t('nav_profile') },
  ];
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${items.length}, 1fr)`,
      borderTop: '1px solid #000',
      background: '#fff', flexShrink: 0,
    }}>
      {items.map((it, i) => {
        const active = it.id === value;
        return (
          <button key={it.id} onClick={() => onChange(it.id)} style={{
            padding: '14px 8px 18px',
            background: active ? '#000' : '#fff',
            color: active ? '#fff' : '#000',
            border: 'none', borderLeft: i === 0 ? 'none' : '1px solid #000',
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
            letterSpacing: '0.16em', textTransform: 'uppercase',
            cursor: 'pointer', lineHeight: 1,
          }}>{it.label}</button>
        );
      })}
    </div>
  );
}
