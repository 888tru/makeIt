import React from 'react';
import { Frame, PageHead, BigTitle, Status } from '../ui/index.js';
import { fmtDate, daysUntil } from '../utils.js';

// ── Summary widget ──────────────────────────────────────────────
function SummaryCell({ fonts, label, value, accent }) {
  return (
    <div style={{ padding: '12px 14px' }}>
      <div style={{
        fontFamily: fonts.mono, fontSize: 8, letterSpacing: '0.18em',
        textTransform: 'uppercase', color: '#888', marginBottom: 6,
      }}>{label}</div>
      <div style={{
        fontFamily: fonts.display, fontSize: 20, fontWeight: 800,
        letterSpacing: '-0.02em', lineHeight: 1, color: accent || '#000',
      }}>{value}</div>
    </div>
  );
}

function SummaryWidget({ state, fonts, lang }) {
  const activeCount = state.promises.filter((p) => p.status === 'active').length;
  const nextActive = state.promises
    .filter((p) => p.status === 'active' && p.deadline)
    .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))[0];

  const nextLabel = nextActive ? daysUntil(nextActive.deadline, lang) : '—';
  const isOverdue = nextLabel === 'Overdue' || nextLabel === 'Просрочено';

  return (
    <div style={{
      margin: '0 20px 16px',
      border: '1px solid #000',
      display: 'grid',
      gridTemplateColumns: '1fr 1px 1fr 1px 1fr',
    }}>
      <SummaryCell
        fonts={fonts}
        label={lang === 'ru' ? 'Серия' : 'Streak'}
        value={String(state.stats.streak).padStart(2, '0')}
      />
      <div style={{ background: '#000' }} />
      <SummaryCell
        fonts={fonts}
        label={lang === 'ru' ? 'Активных' : 'Active'}
        value={String(activeCount).padStart(2, '0')}
      />
      <div style={{ background: '#000' }} />
      <SummaryCell
        fonts={fonts}
        label={lang === 'ru' ? 'След. срок' : 'Next due'}
        value={nextLabel}
        accent={isOverdue ? '#991b1b' : '#000'}
      />
    </div>
  );
}

// ── Promise card — cleaner hierarchy ───────────────────────────
function PromiseCard({ p, fonts, lang, t, onClick }) {
  const countdown = daysUntil(p.deadline, lang);
  const isOverdue = countdown === 'Overdue' || countdown === 'Просрочено';

  return (
    <button
      onClick={onClick}
      style={{
        all: 'unset', cursor: 'pointer', display: 'block',
        width: '100%', boxSizing: 'border-box',
        padding: '16px 20px', borderTop: '1px solid #000',
        background: '#fff', textAlign: 'left',
      }}
      onMouseEnter={(e) => e.currentTarget.style.background = '#fafafa'}
      onMouseLeave={(e) => e.currentTarget.style.background = '#fff'}
    >
      {/* Row 1: status badge + countdown / completed date */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <Status value={p.status} fonts={fonts} t={t} />
        {p.status === 'active' && (
          <span style={{
            fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.08em',
            color: isOverdue ? '#991b1b' : '#555',
            fontWeight: isOverdue ? 600 : 400,
          }}>{countdown}</span>
        )}
        {p.status !== 'active' && p.completedOn && (
          <span style={{ fontFamily: fonts.mono, fontSize: 9, letterSpacing: '0.08em', color: '#888' }}>
            {fmtDate(p.completedOn, lang)}
          </span>
        )}
      </div>

      {/* Row 2: promise text */}
      <div style={{
        fontFamily: fonts.display, fontSize: 19, fontWeight: 700,
        letterSpacing: '-0.02em', lineHeight: 1.15, color: '#000',
        marginBottom: 12, textWrap: 'balance',
      }}>{p.text[lang] || p.text.en}</div>

      {/* Row 3: thin progress bar for recurring active */}
      {p.type === 'recurring' && p.status === 'active' && typeof p.progress === 'number' && (
        <div style={{
          height: 3, background: '#ebebeb', border: '1px solid #e0e0e0',
          position: 'relative', overflow: 'hidden', marginBottom: 10,
        }}>
          <div style={{ position: 'absolute', inset: 0, width: `${p.progress * 100}%`, background: '#000' }} />
        </div>
      )}

      {/* Row 4: witness + progress % */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.08em', color: '#666' }}>
          {p.partner}
        </span>
        {p.type === 'recurring' && typeof p.progress === 'number' && (
          <span style={{ fontFamily: fonts.mono, fontSize: 10, letterSpacing: '0.06em', color: '#000' }}>
            {Math.round(p.progress * 100)}%
          </span>
        )}
      </div>
    </button>
  );
}

// ── Home screen ────────────────────────────────────────────────
export function Home({ state, dispatch, fonts, t, lang, setLang }) {
  const [filter, setFilter] = React.useState('all');

  const filtered = state.promises.filter((p) => {
    if (filter === 'all')    return true;
    if (filter === 'active') return p.status === 'active';
    if (filter === 'wait')   return p.status === 'awaiting';
    if (filter === 'kept')   return p.status === 'kept';
    if (filter === 'broken') return p.status === 'broken';
    return true;
  });

  const filters = [
    { id: 'all',    label: t('home_filter_all') },
    { id: 'active', label: t('home_filter_act') },
    { id: 'wait',   label: t('home_filter_wait') },
    { id: 'kept',   label: t('home_filter_kept') },
    { id: 'broken', label: t('home_filter_brk') },
  ];

  return (
    <Frame fonts={fonts}>
      <PageHead kicker={t('home_kicker')} fonts={fonts} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>

        {/* Title */}
        <div style={{ padding: '20px 20px 14px' }}>
          <BigTitle fonts={fonts} size={30}>{t('home_title')}</BigTitle>
        </div>

        {/* Summary widget */}
        <SummaryWidget state={state} fonts={fonts} lang={lang} />

        {/* Filter strip */}
        <div style={{
          display: 'flex', overflowX: 'auto',
          borderTop: '1px solid #000', borderBottom: '1px solid #000',
        }}>
          {filters.map((f, i) => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              flex: '0 0 auto', padding: '10px 16px',
              background: filter === f.id ? '#000' : '#fff',
              color: filter === f.id ? '#fff' : '#000',
              border: 'none', borderLeft: i === 0 ? 'none' : '1px solid #000',
              fontFamily: fonts.mono, fontSize: 10, fontWeight: 500,
              letterSpacing: '0.14em', textTransform: 'uppercase',
              cursor: 'pointer', whiteSpace: 'nowrap',
            }}>{f.label}</button>
          ))}
        </div>

        {/* Promise list */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {filtered.length === 0 ? (
            <div style={{ padding: '60px 24px', textAlign: 'center' }}>
              <div style={{
                fontFamily: fonts.display, fontSize: 22, fontWeight: 700,
                letterSpacing: '-0.01em', color: '#000', marginBottom: 8,
              }}>{t('home_empty_t')}</div>
              <div style={{
                fontFamily: fonts.mono, fontSize: 11, letterSpacing: '0.04em',
                color: '#666', lineHeight: 1.5,
              }}>{t('home_empty_s')}</div>
            </div>
          ) : filtered.map((p) => (
            <PromiseCard key={p.id} p={p} fonts={fonts} lang={lang} t={t}
              onClick={() => dispatch({ type: 'open_promise', payload: p.id })} />
          ))}
          <div style={{ height: 80 }} />
        </div>
      </div>

      {/* FAB — new promise */}
      <button
        onClick={() => dispatch({ type: 'navigate', payload: 'create' })}
        style={{
          position: 'absolute', right: 20, bottom: 76,
          background: '#000', color: '#fff', border: '1px solid #000',
          padding: '14px 18px',
          fontFamily: fonts.display, fontSize: 12, fontWeight: 700,
          letterSpacing: '0.08em', textTransform: 'uppercase',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10, lineHeight: 1,
        }}>
        <span style={{ fontSize: 18, lineHeight: 0.8 }}>+</span>
        <span>{t('home_new')}</span>
      </button>
    </Frame>
  );
}
