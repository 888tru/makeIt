import React from 'react';
import { Frame, PageHead, Hr, Button, Status } from '../ui/index.js';
import { fmtDate, daysUntil } from '../utils.js';

function DetailRow({ fonts, label, children }) {
  return (
    <div style={{ padding: '18px 0', borderBottom: '1px solid #000' }}>
      <div style={{
        fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
        textTransform: 'uppercase', color: '#000', marginBottom: 8,
      }}>{label}</div>
      {children}
    </div>
  );
}

export function PromiseDetail({ state, dispatch, fonts, t, lang, setLang }) {
  const p = state.promises.find((x) => x.id === state.openPromiseId);
  if (!p) return null;

  const [confirming, setConfirming] = React.useState(false);
  const fullName = state.user
    ? `${state.user.first[lang] || state.user.first.en} ${state.user.last[lang] || state.user.last.en}`
    : '—';

  const countdown = daysUntil(p.deadline, lang);
  const isOverdue = countdown === 'Overdue' || countdown === 'Просрочено';

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={`${t('d_kicker')} · ${p.id}`} fonts={fonts} lang={lang} setLang={setLang}
        onBack={() => dispatch({ type: 'navigate', payload: 'home' })} />

      <div style={{ flex: 1, overflow: 'auto', padding: '24px 24px 100px' }}>
        {/* Sealed date + status badge */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18, gap: 12 }}>
          <div style={{
            fontFamily: fonts.mono, fontSize: 10, color: '#666',
            letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.5,
          }}>
            {t('d_sealed')} {fmtDate(p.sealed, lang)}
          </div>
          <Status value={p.status} fonts={fonts} t={t} />
        </div>

        {/* Promise text */}
        <div style={{
          fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
          textTransform: 'uppercase', color: '#888', marginBottom: 10,
        }}>{fullName} {lang === 'ru' ? 'обещает' : 'promises'}</div>

        <div style={{
          fontFamily: fonts.display, fontSize: 30, fontWeight: 800,
          letterSpacing: '-0.025em', lineHeight: 1.08,
          color: '#000', textWrap: 'balance', marginBottom: 28,
        }}>{p.text[lang] || p.text.en}</div>

        <Hr />

        {/* Terms */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          <DetailRow fonts={fonts} label={t('d_witness')}>
            <div style={{ fontFamily: fonts.body, fontSize: 17, fontWeight: 600 }}>
              {p.partnerName || p.partner}
            </div>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: '#666' }}>{p.partner}</div>
          </DetailRow>

          <DetailRow fonts={fonts} label={t('d_stake')}>
            <div style={{ fontFamily: fonts.body, fontSize: 17, fontWeight: 500, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
              {p.stake[lang] || p.stake.en}
            </div>
          </DetailRow>

          <DetailRow fonts={fonts} label={t('d_deadline')}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
              {p.status === 'active' ? (
                <>
                  <span style={{
                    fontFamily: fonts.body, fontSize: 17, fontWeight: 500,
                    color: isOverdue ? '#991b1b' : '#000',
                  }}>{countdown}</span>
                  <span style={{ fontFamily: fonts.mono, fontSize: 11, color: '#888', letterSpacing: '0.04em' }}>
                    {fmtDate(p.deadline, lang)}
                  </span>
                </>
              ) : (
                <span style={{ fontFamily: fonts.body, fontSize: 17, fontWeight: 500 }}>
                  {fmtDate(p.deadline, lang)}
                </span>
              )}
              {p.type === 'recurring' && (
                <span style={{ fontFamily: fonts.mono, fontSize: 10, color: '#888', letterSpacing: '0.06em' }}>
                  · {t('meta_recurs').toUpperCase()}
                </span>
              )}
            </div>
          </DetailRow>
        </div>

        {/* Status footer — semantic colors matching badges */}
        {p.status === 'awaiting' && (
          <div style={{ marginTop: 20, padding: '14px 16px', border: '1px dashed #92400e', background: '#fffbeb' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.06em', color: '#92400e', lineHeight: 1.5 }}>
              {t('d_awaiting', { p: p.partner })}
            </div>
          </div>
        )}
        {p.status === 'kept' && (
          <div style={{ marginTop: 20, padding: '14px 16px', background: '#166534' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff' }}>
              {t('d_completed', { d: fmtDate(p.completedOn, lang) })}
            </div>
          </div>
        )}
        {p.status === 'broken' && (
          <div style={{ marginTop: 20, padding: '14px 16px', background: '#991b1b', position: 'relative', overflow: 'hidden' }}>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#fff', position: 'relative', zIndex: 1 }}>
              {t('d_failed', { d: fmtDate(p.completedOn, lang) })}
            </div>
          </div>
        )}
      </div>

      {/* Action button — active only */}
      {p.status === 'active' && (
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          padding: 16, background: '#fff', borderTop: '1px solid #000',
        }}>
          {confirming ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              <Button fonts={fonts} variant="secondary" onClick={() => setConfirming(false)}>
                {t('cancel')}
              </Button>
              <Button fonts={fonts} variant="primary"
                onClick={() => dispatch({ type: 'mark_complete', payload: p.id })}>
                ✓ {t('continue')}
              </Button>
            </div>
          ) : (
            <Button fonts={fonts} variant="primary" onClick={() => setConfirming(true)}>
              ✓ {t('d_complete')}
            </Button>
          )}
        </div>
      )}
    </Frame>
  );
}
