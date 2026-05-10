import { t as tFn } from './utils.js';

const FACES = {
  sans: {
    display: '"Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif',
    body:    '"Archivo", "Helvetica Neue", Helvetica, Arial, sans-serif',
    mono:    '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
  },
  serif: {
    display: '"Newsreader", "Times New Roman", Times, serif',
    body:    '"Newsreader", "Times New Roman", Times, serif',
    mono:    '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
  },
  mono: {
    display: '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
    body:    '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
    mono:    '"JetBrains Mono", ui-monospace, "SF Mono", Menlo, monospace',
  },
};

export function useFonts(face) {
  return FACES[face] || FACES.sans;
}

export function useT(lang) {
  return (key, vars) => tFn(key, lang, vars);
}
