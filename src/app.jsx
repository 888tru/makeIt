import React from 'react';
import { useFonts, useT } from './hooks.js';
import { TabBar } from './ui/index.js';

const STORAGE_KEY = 'mk_v1';

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return null;
}

function saveState(state) {
  try {
    const { user, promises, stats } = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ user, promises, stats }));
  } catch {}
}
import { Registration } from './screens/Registration.jsx';
import { Contract } from './screens/Contract.jsx';
import { Home } from './screens/Home.jsx';
import { Create } from './screens/Create.jsx';
import { PromiseDetail } from './screens/PromiseDetail.jsx';
import { Stats } from './screens/Stats.jsx';
import { Profile } from './screens/Profile.jsx';

function reducer(state, action) {
  switch (action.type) {
    case 'register': {
      const f = action.payload;
      return {
        ...state,
        regDraft: f,
        user: {
          first: { en: f.first, ru: f.first },
          last:  { en: f.last,  ru: f.last  },
          email: f.email,
          telegram: f.telegram,
          contractSigned: null,
        },
        screen: 'contract',
      };
    }
    case 'accept_contract': {
      const today = new Date().toISOString().slice(0, 10);
      return {
        ...state,
        user: { ...state.user, contractSigned: today },
        screen: 'home',
        tab: 'home',
      };
    }
    case 'navigate':
      return {
        ...state,
        screen: action.payload,
        tab: ['home', 'stats', 'profile'].includes(action.payload) ? action.payload : state.tab,
      };
    case 'tab':
      return { ...state, tab: action.payload, screen: action.payload };
    case 'open_promise':
      return { ...state, openPromiseId: action.payload, screen: 'detail' };
    case 'mark_complete': {
      const today = new Date().toISOString().slice(0, 10);
      const promises = state.promises.map((p) =>
        p.id === action.payload ? { ...p, status: 'awaiting', completedOn: today } : p
      );
      return { ...state, promises };
    }
    case 'seal_promise': {
      const d = action.payload;
      const today = new Date().toISOString().slice(0, 10);
      const id = 'PR-' + String(Date.now()).slice(-4);
      const newP = {
        id,
        text:        { en: d.text, ru: d.text },
        forSelf:     d.forSelf,
        forName:     d.forName ? { en: d.forName, ru: d.forName } : undefined,
        partner:     d.partner,
        partnerName: d.partner.replace('@', '').replace('_', ' '),
        stake:       { en: d.stake, ru: d.stake },
        type:        d.type,
        days:        d.days,
        deadline:    d.type === 'once' ? d.deadline : null,
        sealed:      today,
        status:      'active',
        progress:    d.type === 'recurring' ? 0 : undefined,
      };
      return {
        ...state,
        promises: [newP, ...state.promises],
        screen: 'detail',
        tab: 'home',
        openPromiseId: id,
        createDraft: null,
      };
    }
    case 'sign_out': {
      try { localStorage.removeItem(STORAGE_KEY); } catch {}
      return { ...BLANK_STATE };
    }
    default:
      return state;
  }
}

const BLANK_STATE = {
  user: null,
  promises: [],
  stats: { rate: 0, streak: 0, total: 0, kept: 0, broken: 0 },
  screen: 'registration',
  tab: 'home',
  openPromiseId: null,
  regDraft: null,
  createDraft: null,
};

function buildInitialState() {
  const saved = loadState();
  if (!saved) return BLANK_STATE;
  const hasUser = saved.user && saved.user.contractSigned;
  return {
    ...BLANK_STATE,
    user: saved.user || null,
    promises: saved.promises || [],
    stats: saved.stats || BLANK_STATE.stats,
    screen: hasUser ? 'home' : (saved.user ? 'contract' : 'registration'),
    tab: 'home',
  };
}

const INITIAL_STATE = buildInitialState();

export default function App() {
  const [state, dispatch] = React.useReducer(reducer, INITIAL_STATE);
  const [lang, setLang] = React.useState('en');
  const [typeface, setTypeface] = React.useState(() => {
    try { return localStorage.getItem('mk_typeface') || 'sans'; } catch { return 'sans'; }
  });

  React.useEffect(() => { saveState(state); }, [state]);

  const fonts = useFonts(typeface);
  const t = useT(lang);

  const handleSetTypeface = (face) => {
    setTypeface(face);
    try { localStorage.setItem('mk_typeface', face); } catch {}
  };

  const showTabBar = ['home', 'stats', 'profile'].includes(state.screen);
  const screenProps = { state, dispatch, fonts, t, lang, setLang };

  let body;
  switch (state.screen) {
    case 'registration':    body = <Registration {...screenProps} />; break;
    case 'contract':        body = <Contract {...screenProps} />; break;
    case 'signed-contract': body = <Contract {...screenProps} signed />; break;
    case 'home':            body = <Home {...screenProps} />; break;
    case 'create':          body = <Create {...screenProps} />; break;
    case 'detail':          body = <PromiseDetail {...screenProps} />; break;
    case 'stats':           body = <Stats {...screenProps} />; break;
    case 'profile':
      body = <Profile {...screenProps} typeface={typeface} setTypeface={handleSetTypeface} />;
      break;
    default:
      body = <Home {...screenProps} />;
  }

  return (
    <div className="mk-shell">
      <div className="mk-phone">
        <div style={{ flex: 1, minHeight: 0, display: 'flex' }}>{body}</div>
        {showTabBar && (
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
            <TabBar
              value={state.tab} fonts={fonts} t={t}
              onChange={(v) => dispatch({ type: 'tab', payload: v })}
            />
          </div>
        )}
      </div>
    </div>
  );
}
