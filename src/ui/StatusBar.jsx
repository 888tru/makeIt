import React from 'react';

export function StatusBar({ fonts }) {
  return (
    <div style={{
      height: 28, padding: '0 14px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: '1px solid #000',
      fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
      letterSpacing: '0.08em', color: '#000',
      background: '#fff', flexShrink: 0,
    }}>
      <span>09:41</span>
      <span style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <span>5G</span>
        <span style={{ display: 'inline-flex', gap: 1.5 }}>
          <i style={{ display: 'inline-block', width: 2, height: 4,  background: '#000' }} />
          <i style={{ display: 'inline-block', width: 2, height: 6,  background: '#000' }} />
          <i style={{ display: 'inline-block', width: 2, height: 8,  background: '#000' }} />
          <i style={{ display: 'inline-block', width: 2, height: 10, background: '#000' }} />
        </span>
        <span style={{
          border: '1px solid #000', padding: '0 2px',
          display: 'inline-flex', alignItems: 'center',
          height: 10, position: 'relative',
        }}>
          <i style={{ width: 14, height: 6, background: '#000' }} />
        </span>
      </span>
    </div>
  );
}
