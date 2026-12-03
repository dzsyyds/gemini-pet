export const SKIN_TOKENS = {
  default: {
    dark: {
      accent: '#8FA2FF',
      soft: 'rgba(143, 162, 255, 0.18)',
      ring: 'rgba(143, 162, 255, 0.45)',
      fg: '#0f172a',
    },
    light: {
      accent: '#4F46E5',
      soft: 'rgba(79, 70, 229, 0.14)',
      ring: 'rgba(79, 70, 229, 0.42)',
      fg: '#ffffff',
    },
  },
  sakura: {
    dark: {
      accent: '#FF9EBB',
      soft: 'rgba(255, 158, 187, 0.20)',
      ring: 'rgba(255, 158, 187, 0.48)',
      fg: '#1f1020',
    },
    light: {
      accent: '#C81E68',
      soft: 'rgba(200, 30, 104, 0.14)',
      ring: 'rgba(200, 30, 104, 0.42)',
      fg: '#ffffff',
    },
  },
  cyber: {
    dark: {
      accent: '#5EEAD4',
      soft: 'rgba(94, 234, 212, 0.18)',
      ring: 'rgba(94, 234, 212, 0.45)',
      fg: '#06201e',
    },
    light: {
      accent: '#0F766E',
      soft: 'rgba(15, 118, 110, 0.14)',
      ring: 'rgba(15, 118, 110, 0.42)',
      fg: '#ffffff',
    },
  },
  moonlight: {
    dark: {
      accent: '#E8C987',
      soft: 'rgba(232, 201, 135, 0.20)',
      ring: 'rgba(232, 201, 135, 0.48)',
      fg: '#1e1608',
    },
    light: {
      accent: '#B45309',
      soft: 'rgba(180, 83, 9, 0.14)',
      ring: 'rgba(180, 83, 9, 0.42)',
      fg: '#ffffff',
    },
  },
};

export function getSkinTokens(skinId, isLight = false) {
  const group = SKIN_TOKENS[skinId] || SKIN_TOKENS.default;
  return isLight ? group.light : group.dark;
}

export function applySkinTokens(el, skinId, isLight = false) {
  if (!el) return getSkinTokens(skinId, isLight);
  const tok = getSkinTokens(skinId, isLight);
  el.style.setProperty('--pet-accent', tok.accent);
  el.style.setProperty('--pet-accent-soft', tok.soft);
  el.style.setProperty('--pet-accent-ring', tok.ring);
  el.style.setProperty('--pet-accent-fg', tok.fg);
  return tok;
}
