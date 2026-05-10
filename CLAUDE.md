# MakeIt — Frontend

Promise-keeping accountability app. Users make promises with a witness (Telegram) and a stake (what they forfeit if they fail). Brutalist Swiss design, bilingual EN/RU.

## Tech stack

- **Vite 5** + **React 18** (ES modules, no class components except ErrorBoundary)
- No router — screen routing via `state.screen` in the reducer
- No CSS framework — all styles are inline React style objects
- Fonts via Google Fonts CDN: Archivo (display/body), JetBrains Mono (mono), Newsreader (serif option), Caveat (handwriting)

## Dev commands

```bash
npm install       # first time
npm run dev       # localhost:5173
npm run build     # dist/
npm run preview   # preview build
```

## Project structure

```
src/
  main.jsx          # entry — mounts App inside ErrorBoundary
  app.jsx           # root component: reducer, localStorage, screen router
  global.css        # reset, body styles, .mk-shell, .mk-phone
  data.js           # SAMPLE seed data (dev only, not used in production flow)
  strings.js        # STRINGS — all UI copy, keyed by EN/RU
  utils.js          # t(), fmtDate(), daysUntil()
  hooks.js          # useFonts(face), useT(lang)
  ErrorBoundary.jsx # class component — catches render errors

  ui/
    index.js        # barrel export for all UI primitives
    Frame.jsx       # full-bleed screen wrapper (100% × 100%)
    PageHead.jsx    # top bar: kicker + lang toggle + back button
    StatusBar.jsx   # fake iOS status bar (time + icons)
    Status.jsx      # colored badge: active / awaiting / kept / broken
    TabBar.jsx      # bottom nav: Promises / Record / Profile
    Button.jsx      # primary (black fill) / secondary (outline)
    Field.jsx       # input/textarea — supports label, error, hint, onBlur
    Primitives.jsx  # BigTitle, Hr, Label

  screens/
    Registration.jsx   # sign-up form with inline validation
    Contract.jsx       # personal contract — press-and-hold to sign
    Home.jsx           # promise ledger — summary widget + filter strip + cards
    Create.jsx         # 5-step wizard (text → for whom → witness → stake → when)
    PromiseDetail.jsx  # single promise view + "I completed this" action
    Stats.jsx          # kept-rate % + streak + history list
    Profile.jsx        # name, typeface, language, sign-out
```

## State shape

```js
{
  user: null | {
    first: { en, ru }, last: { en, ru },
    email, telegram, contractSigned: null | 'YYYY-MM-DD'
  },
  promises: [...],   // see seal_promise in app.jsx for shape
  stats: { rate, streak, total, kept, broken },
  screen: 'registration' | 'contract' | 'home' | 'create' | 'detail' | 'stats' | 'profile',
  tab: 'home' | 'stats' | 'profile',
  openPromiseId: string | null,
  regDraft: object | null,
  createDraft: object | null,
}
```

## Reducer actions

| action | payload | effect |
|--------|---------|--------|
| `register` | form fields | creates user, navigates to contract |
| `accept_contract` | — | sets contractSigned, goes to home |
| `navigate` | screen name | switches screen |
| `tab` | tab name | switches bottom-nav tab + screen |
| `open_promise` | promise id | opens detail view |
| `mark_complete` | promise id | sets status → awaiting |
| `seal_promise` | draft object | creates new promise, opens its detail |
| `sign_out` | — | clears localStorage, resets to blank state |

## Persistence

`localStorage` key `mk_v1` — persisted fields: `user`, `promises`, `stats`.  
On load, `buildInitialState()` in app.jsx restores state and picks the right starting screen.

## i18n pattern

```js
// strings.js
export const STRINGS = {
  my_key: { en: 'Hello', ru: 'Привет' },
};

// utils.js — t(key, lang, vars) replaces %token% placeholders
t('d_awaiting', 'en', { p: '@jan' })  // → "Awaiting @jan"

// hooks.js — useT returns a curried version bound to current lang
const t = useT(lang);
t('my_key')          // → 'Hello' or 'Привет'
t('cr_step', { n: 1, total: 5 })
```

## Font system

```js
// hooks.js — useFonts(face) returns { display, body, mono }
// face: 'sans' | 'serif' | 'mono'
const fonts = useFonts('sans');
// fonts.display → '"Archivo", ...'
// fonts.body    → '"Archivo", ...'
// fonts.mono    → '"JetBrains Mono", ...'
```

User's chosen typeface is persisted in `localStorage('mk_typeface')`.

## Design system rules

- **Colors:** `#000` (black) and `#fff` (white) everywhere except status badges.
- **Status badge colors only:** active #fff/#000, awaiting #92400e, kept #166534, broken #991b1b.
- **Overdue text:** `#991b1b` (same red as broken).
- **Borders:** always `1px solid #000`. No border-radius anywhere.
- **Typography:** display sizes 20–110px, fontWeight 700–900, letterSpacing negative. Mono labels 9–11px, letterSpacing positive, textTransform uppercase.
- **No shadows** except the phone shell on desktop (`box-shadow: 0 8px 40px rgba(0,0,0,0.18)`).
- **Mobile:** `.mk-phone` becomes 100vw × 100svh with no border/shadow (see global.css).
- **Spacing:** 20px side padding standard; 24px for content sections.

## Conventions

- All screen components receive `{ state, dispatch, fonts, t, lang, setLang }`.
- Profile also receives `{ typeface, setTypeface }`.
- `t(key, vars?)` — never pass lang manually inside screens; it's already bound via `useT`.
- Promise `text`, `stake`, `forName` are always `{ en, ru }` objects (even if the user typed in one language).
- Dates are stored as `'YYYY-MM-DD'` ISO strings. Use `fmtDate(iso, lang)` for display.
- `daysUntil(iso, lang)` returns contextual strings: "Today", "Tomorrow", "3 days", "Overdue", or a formatted date for far-future deadlines.

## What's not wired up yet (backend needed)

- Auth (registration creates local user only)
- Telegram notifications (witness receives copy of terms)
- Witness confirmation flow (partner marks kept/broken)
- Real stats computation (currently stored as flat numbers)
- Promise ID generation (currently uses `Date.now().slice(-4)` — collision-prone)
