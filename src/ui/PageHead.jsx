import React from 'react';
import { Kicker } from './Primitives.jsx';

export function PageHead({ kicker, fonts, lang, setLang, onBack }) {
  return (
    <div style={{
      padding: '14px 20px 12px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      borderBottom: '1px solid #000', background: '#fff',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {onBack && (
          <button onClick={onBack} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            padding: 0, fontFamily: fonts.mono, fontSize: 14, fontWeight: 500,
            letterSpacing: '0.04em', color: '#000', lineHeight: 1,
          }}>←</button>
        )}
        <Kicker fonts={fonts}>{kicker}</Kicker>
      </div>
      <div style={{ display: 'flex', gap: 0, border: '1px solid #000' }}>
        {['en', 'ru'].map((l) => (
          <button key={l} onClick={() => setLang(l)} style={{
            padding: '4px 8px',
            background: lang === l ? '#000' : '#fff',
            color: lang === l ? '#fff' : '#000',
            border: 'none', borderLeft: l === 'ru' ? '1px solid #000' : 'none',
            fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            cursor: 'pointer', lineHeight: 1,
          }}>{l === 'en' ? 'EN' : 'РУ'}</button>
        ))}
      </div>
    </div>
  );
}
