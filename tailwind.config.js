import tokens from './tokens.json';

/** Extract $value from token objects, or return the object as-is if it's a primitive */
function extractValue(obj) {
  if (obj && typeof obj === 'object' && '$value' in obj) {
    return obj.$value;
  }
  return obj;
}

// Colors: primary 100-950
const primaryColors = {};
if (tokens.primary) {
  for (const [shade, token] of Object.entries(tokens.primary)) {
    if (token?.$value) primaryColors[shade] = token.$value;
  }
}

// Font families
const fontFamilies = {
  sans: [extractValue(tokens['Font Family']?.Text) || 'Karla', 'sans-serif'],
  serif: [extractValue(tokens.fontFamilies?.['cormorant-garamond']) || 'Cormorant Garamond', 'serif'],
  avenir: [extractValue(tokens.fontFamilies?.avenir) || 'Karla', 'sans-serif'],
};

// Font sizes (fontSize 0-8: 10, 12, 14, 16, 18, 20, 24, 40, 96)
const fontSizes = {};
if (tokens.fontSize) {
  for (const [key, token] of Object.entries(tokens.fontSize)) {
    if (token?.$value) fontSizes[key] = [`${token.$value}px`, { lineHeight: '1.25' }];
  }
}

// Line heights from Scale and paragraph tokens
const lineHeights = {
  none: '1',
  tight: '1.25',
  snug: '1.375',
  normal: '1.5',
  relaxed: '1.625',
  loose: '2',
  ...(tokens.Scale && {
    'scale-600': `${extractValue(tokens.Scale['600'])}px`,
    'scale-700': `${extractValue(tokens.Scale['700'])}px`,
    'scale-1000': `${extractValue(tokens.Scale['1000'])}px`,
  }),
  ...(tokens['paragraph x small']?.['line height'] && {
    'paragraph-xs': `${extractValue(tokens['paragraph x small']['line height'])}px`,
  }),
  ...(tokens['paragraph med']?.['line height'] && {
    'paragraph-med': `${extractValue(tokens['paragraph med']['line height'])}px`,
  }),
  ...(tokens['paragraph large']?.['line height'] && {
    'paragraph-lg': `${extractValue(tokens['paragraph large']['line height'])}px`,
  }),
  ...(tokens.HERO?.['line height'] && {
    hero: `${extractValue(tokens.HERO['line height'])}px`,
  }),
  ...(tokens.lineHeights && Object.fromEntries(
    Object.entries(tokens.lineHeights).map(([k, v]) => [`lh-${k}`, `${extractValue(v)}px`])
  )),
};

// Letter spacing
const letterSpacing = {};
if (tokens.letterSpacing) {
  for (const [key, token] of Object.entries(tokens.letterSpacing)) {
    const val = extractValue(token);
    letterSpacing[key] = typeof val === 'number' ? `${val}px` : val;
  }
}

// Spacing scale from fontSize + paragraph/scale tokens (design system source of truth)
const spacing = {
  0: '0px',
  2: '2px',
  4: '4px',
  8: '8px',
  // fontSize scale
  10: tokens.fontSize?.['0']?.$value ? `${tokens.fontSize['0'].$value}px` : '10px',
  12: tokens.fontSize?.['1']?.$value ? `${tokens.fontSize['1'].$value}px` : '12px',
  14: tokens.fontSize?.['2']?.$value ? `${tokens.fontSize['2'].$value}px` : '14px',
  16: tokens.fontSize?.['3']?.$value ? `${tokens.fontSize['3'].$value}px` : '16px',
  18: tokens.fontSize?.['4']?.$value ? `${tokens.fontSize['4'].$value}px` : '18px',
  20: tokens.fontSize?.['5']?.$value ? `${tokens.fontSize['5'].$value}px` : '20px',
  24: tokens.fontSize?.['6']?.$value ? `${tokens.fontSize['6'].$value}px` : '24px',
  28: tokens.Scale?.['700']?.$value ? `${tokens.Scale['700'].$value}px` : '28px',
  32: tokens['paragraph med']?.['line height']?.$value ? `${tokens['paragraph med']['line height'].$value}px` : '32px',
  40: tokens.fontSize?.['7']?.$value ? `${tokens.fontSize['7'].$value}px` : '40px',
  48: tokens.Scale?.['1000']?.$value ? `${tokens.Scale['1000'].$value}px` : '48px',
  96: tokens.fontSize?.['8']?.$value ? `${tokens.fontSize['8'].$value}px` : '96px',
  // paragraph & scale line heights
  'paragraph-xs': tokens['paragraph x small']?.['line height']?.$value ? `${tokens['paragraph x small']['line height'].$value}px` : '16px',
  'paragraph-med': tokens['paragraph med']?.['line height']?.$value ? `${tokens['paragraph med']['line height'].$value}px` : '32px',
  'paragraph-lg': tokens['paragraph large']?.['line height']?.$value ? `${tokens['paragraph large']['line height'].$value}px` : '24px',
  'scale-600': tokens.Scale?.['600']?.$value ? `${tokens.Scale['600'].$value}px` : '24px',
  'scale-700': tokens.Scale?.['700']?.$value ? `${tokens.Scale['700'].$value}px` : '28px',
  'scale-1000': tokens.Scale?.['1000']?.$value ? `${tokens.Scale['1000'].$value}px` : '48px',
  hero: tokens.HERO?.['line height']?.$value ? `${tokens.HERO['line height'].$value}px` : '100px',
};

// Font weights (map semantic names to numeric values for Tailwind)
const fontWeights = {
  light: '300',
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  ...(tokens['Font Weight'] && {
    'font-regular': '400',
    'font-light': '300',
    'font-bold': '700',
  }),
};

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: primaryColors,
      },
      fontFamily: fontFamilies,
      fontSize: fontSizes,
      lineHeight: lineHeights,
      letterSpacing,
      spacing,
      fontWeight: fontWeights,
    },
  },
  plugins: [],
};
