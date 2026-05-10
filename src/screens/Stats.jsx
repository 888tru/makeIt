import React from 'react';
import { Frame, PageHead, BigTitle, Status } from '../ui/index.js';
import { fmtDate } from '../utils.js';

function BigStat({ fonts, label, value, divider }) {
  return (
    <div style={{ padding: '24px 20px', borderRight: divider ? '1px solid #000' : 'none' }}>
      <div style={{
        fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.16em',
        textTransform: 'uppercase', color: '#000', marginBottom: 14,
      }}>{label}</div>
      <div style={{
        fontFamily: fonts.display, fontSize: 56, fontWeight: 800,
        letterSpacing: '-0.04em', lineHeight: 0.9, color: '#000',
        fontVariantNumeric: 'tabular-nums',
      }}>{String(value).padStart(2, '0')}</div>
    </div>
  );
}

export function Stats({ state, dispatch, fonts, t, lang, setLang }) {
  const s = state.stats;
  const pct = Math.round(s.rate * 100);
  const isEmpty = state.promises.length === 0;

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={t('s_kicker')} fonts={fonts} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '24px 20px 24px' }}>
          <BigTitle fonts={fonts} size={32}>{t('s_title')}</BigTitle>
        </div>

        {isEmpty ? (
          <div style={{ padding: '48px 24px', textAlign: 'center' }}>
            <div style={{
              fontFamily: fonts.display, fontSize: 20, fontWeight: 700,
              letterSpacing: '-0.01em', color: '#000', marginBottom: 10,
            }}>{t('s_empty_t')}</div>
            <div style={{
              fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.04em',
              color: '#666', lineHeight: 1.6,
            }}>{t('s_empty_s')}</div>
          </div>
        ) : (
          <>
            <div style={{ borderTop: '1px solid #000', borderBottom: '1px solid #000', padding: '24px 20px' }}>
              <div style={{
                fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.16em',
                textTransform: 'uppercase', color: '#000', marginBottom: 10,
              }}>{t('s_rate')}</div>
              <div style={{
                fontFamily: fonts.display, fontSize: 110, fontWeight: 800,
                letterSpacing: '-0.06em', lineHeight: 0.85, color: '#000',
                fontVariantNumeric: 'tabular-nums', display: 'flex', alignItems: 'flex-start',
              }}>
                {pct}<span style={{ fontSize: 40, marginTop: 14, marginLeft: 4 }}>%</span>
              </div>
              <div style={{ height: 6, background: '#fff', border: '1px solid #000', marginTop: 18, position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: '#000' }} />
              </div>
              <div style={{
                display: 'flex', justifyContent: 'space-between',
                fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.1em',
                color: '#000', marginTop: 6,
              }}>
                <span>{s.kept}/{s.total} {t('s_kept').toUpperCase()}</span>
                <span>{s.broken} {t('s_broken').toUpperCase()}</span>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid #000' }}>
              <BigStat fonts={fonts} label={t('s_streak')} value={s.streak} divider />
              <BigStat fonts={fonts} label={t('s_total')} value={s.total} />
            </div>

            <div style={{ padding: '24px 20px 12px' }}>
              <div style={{
                fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.16em',
                textTransform: 'uppercase', color: '#000',
              }}>{t('s_history')}</div>
            </div>

            {state.promises.map((p) => (
              <div key={p.id} style={{
                borderTop: '1px solid #000', padding: '14px 20px',
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14,
                cursor: 'pointer',
              }} onClick={() => dispatch({ type: 'open_promise', payload: p.id })}>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{
                    fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.14em',
                    color: '#000', marginBottom: 4,
                  }}>{p.id} · {fmtDate(p.deadline, lang)}</div>
                  <div style={{
                    fontFamily: fonts.body, fontSize: 14, fontWeight: 500,
                    letterSpacing: '-0.01em', color: '#000',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>{p.text[lang] || p.text.en}</div>
                </div>
                <Status value={p.status} fonts={fonts} t={t} />
              </div>
            ))}
            <div style={{ borderTop: '1px solid #000', height: 40 }} />
          </>
        )}
      </div>
    </Frame>
  );
}
