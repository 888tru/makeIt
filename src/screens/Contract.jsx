import React from 'react';
import { Frame, PageHead, BigTitle, Hr, Button } from '../ui/index.js';
import { fmtDate } from '../utils.js';

export function Contract({ state, dispatch, fonts, t, lang, setLang, signed = false }) {
  const HOLD_MS = 1400;
  const [revealed, setRevealed] = React.useState(signed ? 5 : 0);
  const [held, setHeld] = React.useState(0);
  const holdRef = React.useRef(null);
  const holdStartRef = React.useRef(0);

  React.useEffect(() => {
    if (signed) return undefined;
    const ids = [];
    for (let i = 0; i < 5; i++) {
      ids.push(setTimeout(() => setRevealed((r) => Math.max(r, i + 1)), 350 + i * 600));
    }
    return () => ids.forEach(clearTimeout);
  }, [signed]);

  const startHold = () => {
    if (signed || held >= 1) return;
    holdStartRef.current = performance.now();
    const tick = () => {
      const elapsed = performance.now() - holdStartRef.current;
      const pct = Math.min(1, elapsed / HOLD_MS);
      setHeld(pct);
      if (pct < 1) holdRef.current = requestAnimationFrame(tick);
      else dispatch({ type: 'accept_contract' });
    };
    holdRef.current = requestAnimationFrame(tick);
  };
  const cancelHold = () => {
    if (held >= 1) return;
    cancelAnimationFrame(holdRef.current);
    setHeld(0);
  };

  const fullName = state.user
    ? `${state.user.first[lang] || state.user.first.en} ${state.user.last[lang] || state.user.last.en}`
    : (state.regDraft ? `${state.regDraft.first} ${state.regDraft.last}` : '——');

  const paragraphs = ['ctr_p1', 'ctr_p2', 'ctr_p3', 'ctr_p4', 'ctr_p5'];
  const allRevealed = revealed >= 5;

  return (
    <Frame fonts={fonts}>
      <PageHead
        kicker={t('ctr_kicker')} fonts={fonts} lang={lang} setLang={setLang}
        onBack={signed ? () => dispatch({ type: 'navigate', payload: 'profile' }) : undefined}
      />
      <div style={{ padding: '32px 28px 24px', flex: 1, display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div>
          <div style={{
            fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.16em',
            textTransform: 'uppercase', color: '#000', marginBottom: 8,
          }}>Personal&nbsp;Contract&nbsp;·&nbsp;Личный&nbsp;Договор</div>
          <BigTitle fonts={fonts} size={28}>{t('ctr_title')}</BigTitle>
        </div>

        <Hr />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, flex: 1 }}>
          {paragraphs.map((k, i) => {
            const template = t(k);
            const text = i !== 0 ? t(k, { name: fullName }) : template;
            const visible = signed || revealed > i;
            const parts = i === 0 ? template.split('%name%') : null;

            return (
              <p key={k} style={{
                margin: 0,
                fontFamily: fonts.body,
                fontSize: i === 0 || i === 4 ? 22 : 17,
                fontWeight: i === 0 || i === 4 ? 700 : 500,
                letterSpacing: '-0.01em', lineHeight: 1.32, color: '#000',
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(8px)',
                transition: 'opacity .8s ease-out, transform .8s ease-out',
              }}>
                {i === 0 ? (
                  <>
                    {parts[0]}
                    <span style={{
                      textDecoration: 'underline', textDecorationThickness: '2px',
                      textUnderlineOffset: 4, fontWeight: 800,
                    }}>{fullName}</span>
                    {parts[1] || ''}
                  </>
                ) : text}
              </p>
            );
          })}
        </div>

        {(signed || allRevealed) && (
          <div style={{ marginTop: 8 }}>
            <Hr />
            <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', paddingTop: 18 }}>
              <div>
                <div style={{
                  fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.14em',
                  textTransform: 'uppercase', color: '#000',
                }}>{t('ctr_signed')}</div>
                <div style={{
                  fontFamily: fonts.mono, fontSize: 12, color: '#000',
                  marginTop: 4, letterSpacing: '0.04em',
                }}>
                  {signed && state.user?.contractSigned
                    ? fmtDate(state.user.contractSigned, lang)
                    : '—————————————'}
                </div>
              </div>
              <div style={{
                fontFamily: '"Caveat", "Brush Script MT", cursive',
                fontSize: 36, lineHeight: 1, color: '#000',
                transform: 'rotate(-3deg)', fontStyle: 'italic', fontWeight: 600,
                opacity: signed ? 1 : 0.85,
              }}>{fullName}</div>
            </div>
          </div>
        )}
      </div>

      {!signed && allRevealed && (
        <div style={{ padding: '0 24px 24px', flexShrink: 0 }}>
          <button
            onMouseDown={startHold} onMouseUp={cancelHold} onMouseLeave={cancelHold}
            onTouchStart={startHold} onTouchEnd={cancelHold}
            style={{
              position: 'relative', width: '100%', overflow: 'hidden',
              border: '1px solid #000', background: '#fff', cursor: 'pointer',
              padding: '20px 20px',
            }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, bottom: 0,
              width: `${held * 100}%`, background: '#000',
              transition: held === 0 ? 'width .25s' : 'none',
            }} />
            <div style={{
              position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              fontFamily: fonts.display, fontSize: 14, fontWeight: 700,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              color: held > 0.5 ? '#fff' : '#000',
              mixBlendMode: held > 0 ? 'difference' : 'normal',
            }}>
              <span>{held >= 1 ? t('ctr_accept') : t('ctr_hold')}</span>
              <span style={{ fontFamily: fonts.mono, fontSize: 11, opacity: 0.7 }}>
                {Math.round(held * 100)}%
              </span>
            </div>
          </button>
        </div>
      )}

      {signed && (
        <div style={{ padding: '0 24px 24px', flexShrink: 0 }}>
          <Button fonts={fonts} variant="secondary"
            onClick={() => dispatch({ type: 'navigate', payload: 'profile' })}>
            ← {t('back')}
          </Button>
        </div>
      )}
    </Frame>
  );
}
