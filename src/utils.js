import { STRINGS } from './strings.js';

export function t(key, lang, vars) {
  const row = STRINGS[key];
  if (!row) return key;
  let s = row[lang] ?? row.en ?? key;
  if (vars) for (const k in vars) s = s.split('%' + k + '%').join(vars[k]);
  return s;
}

export function fmtDate(iso, lang) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  const months = lang === 'ru'
    ? ['янв','фев','мар','апр','мая','июн','июл','авг','сен','окт','ноя','дек']
    : ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return `${String(d.getDate()).padStart(2, '0')} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

export function daysUntil(iso, lang) {
  if (!iso) return '—';
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(iso + 'T00:00:00');
  const diff = Math.round((deadline - today) / (1000 * 60 * 60 * 24));
  if (diff < 0)   return lang === 'ru' ? 'Просрочено' : 'Overdue';
  if (diff === 0) return lang === 'ru' ? 'Сегодня'    : 'Today';
  if (diff === 1) return lang === 'ru' ? 'Завтра'     : 'Tomorrow';
  if (diff <= 13) return lang === 'ru' ? `${diff} дн.` : `${diff} days`;
  return fmtDate(iso, lang);
}
