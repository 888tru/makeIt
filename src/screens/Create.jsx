import React from 'react';
import { Frame, PageHead, BigTitle, Hr, Field, Button, Label } from '../ui/index.js';
import { fmtDate } from '../utils.js';

function Detail({ fonts, label, value }) {
  return (
    <div>
      <div style={{
        fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
        textTransform: 'uppercase', color: '#000', marginBottom: 4,
      }}>{label}</div>
      <div style={{
        fontFamily: fonts.body, fontSize: 14, fontWeight: 500,
        color: '#000', letterSpacing: '-0.01em', lineHeight: 1.3,
      }}>{value || '—'}</div>
    </div>
  );
}

export function Create({ state, dispatch, fonts, t, lang, setLang }) {
  const [step, setStep] = React.useState(0);
  const [draft, setDraft] = React.useState(state.createDraft || {
    text: '', forSelf: true, forName: '',
    partner: '', stake: '', type: 'once', deadline: '',
    days: [1, 3, 5],
  });
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));

  const total = 5;
  const stepValid = [
    () => draft.text.trim().length > 4,
    () => draft.forSelf || draft.forName.trim().length > 0,
    () => /^@?\w{3,}$/.test(draft.partner.trim()),
    () => draft.stake.trim().length > 2,
    () => draft.type === 'once' ? !!draft.deadline : draft.days.length > 0,
  ];
  const canNext = stepValid[step]?.() ?? true;
  const onNext = () => {
    if (!canNext) return;
    if (step === total - 1) setStep(total);
    else setStep(step + 1);
  };
  const onBack = () => {
    if (step === 0) dispatch({ type: 'navigate', payload: 'home' });
    else setStep(step - 1);
  };
  const onSeal = () => dispatch({ type: 'seal_promise', payload: draft });

  const dayLabels = lang === 'ru'
    ? ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб']
    : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={t('cr_title')} fonts={fonts} lang={lang} setLang={setLang} onBack={onBack} />

      <div style={{
        borderBottom: '1px solid #000', padding: '12px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{
          fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#000',
        }}>
          {step < total ? t('cr_step', { n: step + 1, total }) : t('cr_review')}
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} style={{
              width: 18, height: 4,
              background: i <= (step >= total ? total - 1 : step) ? '#000' : 'transparent',
              border: '1px solid #000',
            }} />
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '28px 24px 24px' }}>
        {step === 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <BigTitle fonts={fonts} size={30}>{t('cr_q1')}</BigTitle>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: '#666', letterSpacing: '0.04em', lineHeight: 1.5 }}>
              {t('cr_q1_h')}
            </div>
            <Field fonts={fonts} value={draft.text} onChange={(v) => set('text', v)}
              placeholder={t('cr_q1_ph')} multiline autoFocus />
          </div>
        )}

        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            <BigTitle fonts={fonts} size={30}>{t('cr_q2')}</BigTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid #000' }}>
              {[{ id: true, label: t('cr_q2_self') }, { id: false, label: t('cr_q2_other') }].map((opt, i) => {
                const on = draft.forSelf === opt.id;
                return (
                  <button key={String(opt.id)} onClick={() => set('forSelf', opt.id)} style={{
                    padding: '24px 16px', background: on ? '#000' : '#fff',
                    color: on ? '#fff' : '#000', border: 'none',
                    borderLeft: i === 0 ? 'none' : '1px solid #000',
                    fontFamily: fonts.display, fontSize: 14, fontWeight: 700,
                    letterSpacing: '0.04em', textTransform: 'uppercase',
                    cursor: 'pointer', lineHeight: 1.2,
                  }}>{opt.label}</button>
                );
              })}
            </div>
            {!draft.forSelf && (
              <Field fonts={fonts} label={t('cr_q2_name')} value={draft.forName}
                onChange={(v) => set('forName', v)} autoFocus />
            )}
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <BigTitle fonts={fonts} size={30}>{t('cr_q3')}</BigTitle>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: '#666', letterSpacing: '0.04em', lineHeight: 1.5 }}>
              {t('cr_q3_h')}
            </div>
            <Field fonts={fonts} value={draft.partner}
              onChange={(v) => {
                const cleaned = v.startsWith('@') || v === '' ? v : '@' + v;
                set('partner', cleaned);
              }}
              placeholder={t('cr_q3_ph')} autoFocus />
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <BigTitle fonts={fonts} size={30}>{t('cr_q4')}</BigTitle>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: '#666', letterSpacing: '0.04em', lineHeight: 1.5 }}>
              {t('cr_q4_h')}
            </div>
            <Field fonts={fonts} value={draft.stake} onChange={(v) => set('stake', v)}
              placeholder={t('cr_q4_ph')} multiline autoFocus />
          </div>
        )}

        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <BigTitle fonts={fonts} size={30}>{t('cr_q5')}</BigTitle>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: '1px solid #000' }}>
              {['once', 'recurring'].map((id, i) => {
                const on = draft.type === id;
                return (
                  <button key={id} onClick={() => set('type', id)} style={{
                    padding: '20px 12px', background: on ? '#000' : '#fff',
                    color: on ? '#fff' : '#000', border: 'none',
                    borderLeft: i === 0 ? 'none' : '1px solid #000',
                    fontFamily: fonts.display, fontSize: 13, fontWeight: 700,
                    letterSpacing: '0.04em', textTransform: 'uppercase', cursor: 'pointer',
                  }}>{id === 'once' ? t('cr_q5_once') : t('cr_q5_recur')}</button>
                );
              })}
            </div>
            {draft.type === 'once' ? (
              <Field fonts={fonts} type="date" label={t('cr_q5_date')}
                value={draft.deadline} onChange={(v) => set('deadline', v)} />
            ) : (
              <div>
                <Label fonts={fonts}>{t('cr_q5_days')}</Label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', border: '1px solid #000' }}>
                  {dayLabels.map((d, i) => {
                    const on = draft.days.includes(i);
                    return (
                      <button key={i} onClick={() => set('days', on ? draft.days.filter((x) => x !== i) : [...draft.days, i])} style={{
                        padding: '14px 0', background: on ? '#000' : '#fff',
                        color: on ? '#fff' : '#000', border: 'none',
                        borderLeft: i === 0 ? 'none' : '1px solid #000',
                        fontFamily: fonts.display, fontSize: 13, fontWeight: 700,
                        cursor: 'pointer',
                      }}>{d}</button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {step === total && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <BigTitle fonts={fonts} size={28}>{t('cr_review')}</BigTitle>
            <div style={{ fontFamily: fonts.mono, fontSize: 11, color: '#666', letterSpacing: '0.04em', lineHeight: 1.5 }}>
              {t('cr_review_h')}
            </div>
            <div style={{ border: '1px solid #000', padding: '20px 16px' }}>
              <div style={{
                fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.16em',
                textTransform: 'uppercase', color: '#000', marginBottom: 12,
              }}>I, {state.user
                ? `${state.user.first[lang] || state.user.first.en} ${state.user.last[lang] || state.user.last.en}`
                : '—'} promise</div>
              <div style={{
                fontFamily: fonts.display, fontSize: 22, fontWeight: 700,
                letterSpacing: '-0.01em', lineHeight: 1.15, marginBottom: 16,
              }}>{draft.text}</div>
              <Hr />
              <div style={{ paddingTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <Detail fonts={fonts} label={t('meta_witness')} value={draft.partner} />
                <Detail fonts={fonts} label={t('meta_due')}
                  value={draft.type === 'once' ? fmtDate(draft.deadline, lang) : t('meta_recurs')} />
              </div>
              <div style={{ marginTop: 14 }}>
                <Detail fonts={fonts} label={t('meta_stake')} value={draft.stake} />
              </div>
            </div>
            <div style={{
              fontFamily: fonts.mono, fontSize: 10, color: '#000',
              letterSpacing: '0.06em', lineHeight: 1.5, padding: '12px 14px',
              border: '1px dashed #000',
            }}>
              ✉ {t('cr_tg_notice', { p: draft.partner })}
            </div>
          </div>
        )}
      </div>

      <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 8, flexShrink: 0, borderTop: '1px solid #000' }}>
        <Button fonts={fonts} variant="secondary" full={false} onClick={onBack}
          style={{ padding: '18px 22px' }}>← {t('back')}</Button>
        {step < total ? (
          <Button fonts={fonts} variant="primary" disabled={!canNext} onClick={onNext}>
            {t('next')} →
          </Button>
        ) : (
          <Button fonts={fonts} variant="primary" onClick={onSeal}>
            ⬛ {t('cr_seal')}
          </Button>
        )}
      </div>
    </Frame>
  );
}
