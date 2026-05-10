import React from 'react';
import { Frame, PageHead, BigTitle, Hr, Field, Button } from '../ui/index.js';

function validate(form, t) {
  const e = {};
  if (!form.first.trim())  e.first    = t('err_required');
  if (!form.last.trim())   e.last     = t('err_required');
  if (!form.email.trim())  e.email    = t('err_required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('err_email_fmt');
  if (!form.password)      e.password = t('err_required');
  else if (form.password.length < 6) e.password = t('err_pass_short');
  if (!form.telegram.trim()) e.telegram = t('err_required');
  else if (!/^@\w{3,}$/.test(form.telegram.trim())) e.telegram = t('err_tg_fmt');
  return e;
}

export function Registration({ state, dispatch, fonts, t, lang, setLang }) {
  const [form, setForm] = React.useState(state.regDraft || {
    first: '', last: '', email: '', password: '', telegram: '',
  });
  const [touched, setTouched] = React.useState({});

  const update = (k, v) => {
    const cleaned = k === 'telegram' && v && !v.startsWith('@') ? '@' + v : v;
    setForm((f) => ({ ...f, [k]: cleaned }));
  };
  const touch = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const errors = validate(form, t);
  const visibleErrors = Object.fromEntries(
    Object.entries(errors).filter(([k]) => touched[k])
  );
  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = () => {
    if (!isValid) {
      setTouched({ first: true, last: true, email: true, password: true, telegram: true });
      return;
    }
    dispatch({ type: 'register', payload: form });
  };

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={t('reg_kicker')} fonts={fonts} lang={lang} setLang={setLang} />
      <div style={{ padding: '32px 24px 24px', flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 28 }}>
        <div>
          <div style={{
            fontFamily: fonts.display, fontSize: 56, fontWeight: 900,
            letterSpacing: '-0.04em', lineHeight: 0.85, color: '#000',
          }}>MAKE<br />IT.</div>
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, marginTop: 12,
            letterSpacing: '0.06em', color: '#000', lineHeight: 1.4,
          }}>{t('brand_sub')}</div>
        </div>

        <Hr />

        <div>
          <BigTitle fonts={fonts} size={26}>{t('reg_title')}</BigTitle>
          <div style={{
            fontFamily: fonts.mono, fontSize: 11, color: '#666',
            letterSpacing: '0.04em', marginTop: 10,
          }}>{t('reg_sub')}</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Field fonts={fonts} label={t('reg_first')} value={form.first}
              onChange={(v) => update('first', v)} onBlur={() => touch('first')}
              error={visibleErrors.first} />
            <Field fonts={fonts} label={t('reg_last')} value={form.last}
              onChange={(v) => update('last', v)} onBlur={() => touch('last')}
              error={visibleErrors.last} />
          </div>
          <Field fonts={fonts} label={t('reg_email')} value={form.email}
            onChange={(v) => update('email', v)} onBlur={() => touch('email')}
            type="email" error={visibleErrors.email} />
          <Field fonts={fonts} label={t('reg_pass')} value={form.password}
            onChange={(v) => update('password', v)} onBlur={() => touch('password')}
            type="password" error={visibleErrors.password} />
          <Field fonts={fonts} label={t('reg_tg')} value={form.telegram}
            onChange={(v) => update('telegram', v)} onBlur={() => touch('telegram')}
            placeholder={t('reg_tg_hint')} error={visibleErrors.telegram} />
        </div>
      </div>

      <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: 10, flexShrink: 0 }}>
        <Button fonts={fonts} variant="primary" onClick={handleSubmit}>
          {t('reg_submit')} →
        </Button>
        <button style={{
          background: 'transparent', border: 'none', cursor: 'pointer',
          padding: 8, fontFamily: fonts.mono, fontSize: 10,
          letterSpacing: '0.12em', textTransform: 'uppercase', color: '#000',
        }}>{t('reg_signin')}</button>
      </div>
    </Frame>
  );
}
