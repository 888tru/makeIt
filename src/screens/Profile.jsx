import React from 'react';
import { Frame, PageHead, BigTitle, Button } from '../ui/index.js';
import { fmtDate } from '../utils.js';

function Row({ fonts, label, children }) {
  return (
    <div style={{
      borderBottom: '1px solid #000', padding: '16px 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
    }}>
      <div style={{
        fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.16em',
        textTransform: 'uppercase', color: '#000',
      }}>{label}</div>
      {children}
    </div>
  );
}

export function Profile({ state, dispatch, fonts, t, lang, setLang, typeface, setTypeface }) {
  const u = state.user || {
    first: { en: '—', ru: '—' }, last: { en: '', ru: '' },
    email: '—', telegram: '—', contractSigned: '—',
  };
  const fullName = `${u.first[lang] || u.first.en} ${u.last[lang] || u.last.en}`;

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={t('p_kicker')} fonts={fonts} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '28px 20px 24px' }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.14em',
            textTransform: 'uppercase', color: '#000', marginBottom: 12,
          }}>{t('p_title')}</div>
          <BigTitle fonts={fonts} size={36}>{fullName}</BigTitle>
          <div style={{
            fontFamily: fonts.mono, fontSize: 12, color: '#000',
            letterSpacing: '0.04em', marginTop: 12, lineHeight: 1.6,
          }}>
            {u.email}<br />{u.telegram}
          </div>
        </div>

        <button onClick={() => dispatch({ type: 'navigate', payload: 'signed-contract' })} style={{
          all: 'unset', cursor: 'pointer', display: 'block', width: '100%',
          boxSizing: 'border-box',
          borderTop: '1px solid #000', borderBottom: '1px solid #000',
          padding: '20px',
          background: '#000', color: '#fff',
        }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
            textTransform: 'uppercase', color: '#fff', marginBottom: 10, opacity: 0.7,
          }}>№ 0002 · Signed {fmtDate(u.contractSigned, lang)}</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{
              fontFamily: fonts.display, fontSize: 24, fontWeight: 800,
              letterSpacing: '-0.02em', lineHeight: 1,
            }}>{t('p_my_ctr')}</div>
            <div style={{ fontFamily: fonts.mono, fontSize: 18 }}>→</div>
          </div>
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.04em',
            marginTop: 6, opacity: 0.7,
          }}>{t('p_my_ctr_s')}</div>
        </button>

        <Row fonts={fonts} label={t('p_lang')}>
          <div style={{ display: 'flex', border: '1px solid #000' }}>
            {['en', 'ru'].map((l, i) => (
              <button key={l} onClick={() => setLang(l)} style={{
                padding: '6px 12px',
                background: lang === l ? '#000' : '#fff',
                color: lang === l ? '#fff' : '#000',
                border: 'none', borderLeft: i === 0 ? 'none' : '1px solid #000',
                fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
                letterSpacing: '0.12em', cursor: 'pointer',
              }}>{l === 'en' ? 'EN' : 'РУ'}</button>
            ))}
          </div>
        </Row>

        <Row fonts={fonts} label={t('p_typeface')}>
          <div style={{ display: 'flex', border: '1px solid #000' }}>
            {['sans', 'serif', 'mono'].map((f, i) => (
              <button key={f} onClick={() => setTypeface(f)} style={{
                padding: '6px 10px',
                background: typeface === f ? '#000' : '#fff',
                color: typeface === f ? '#fff' : '#000',
                border: 'none', borderLeft: i === 0 ? 'none' : '1px solid #000',
                fontFamily: fonts.mono, fontSize: 9, fontWeight: 500,
                letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer',
              }}>{f}</button>
            ))}
          </div>
        </Row>

        <Row fonts={fonts} label={t('p_theme')}>
          <span style={{ fontFamily: fonts.mono, fontSize: 12, color: '#000', letterSpacing: '0.06em' }}>
            {t('p_theme_sys').toUpperCase()}
          </span>
        </Row>

        <div style={{ padding: '24px 20px 0' }}>
          <Button fonts={fonts} variant="secondary"
            onClick={() => dispatch({ type: 'sign_out' })}>
            {t('p_signout')}
          </Button>
        </div>

        <div style={{ padding: '20px', textAlign: 'center' }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
            color: '#666', textTransform: 'uppercase',
          }}>MAKEIT · v 0.1.0 · 2026</div>
        </div>
      </div>
    </Frame>
  );
}
