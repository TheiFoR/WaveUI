// Keeps component styles on the design tokens from src/styles/tokens.css.
// A raw color, font size, weight, radius or spacing in a component is an error;
// use a token instead, or add a new token to tokens.css first.

/** Values that are fine without a token. */
const allowedValues = [
  '0',
  'auto',
  'none',
  'inherit',
  'initial',
  'unset',
  'transparent',
  'currentColor',
  'normal',
  // Tiny nudges (1–3px) for borders and icons are clearer as plain numbers.
  '/^-?[0-3](\\.\\d+)?px$/',
  // Negative offsets are written in px.
  '/^-\\d+(\\.\\d+)?px$/',
]

/** @type {import('stylelint').Config} */
export default {
  ignoreFiles: ['src/styles/tokens.css'],
  overrides: [
    {
      files: ['**/*.vue'],
      customSyntax: 'postcss-html',
    },
  ],
  plugins: ['stylelint-declaration-strict-value'],
  rules: {
    // Palette colors (neutral-*, white, black, green-500…) are only for tokens.css;
    // components use semantic tokens such as --color-text-muted or --color-border.
    'declaration-property-value-disallowed-list': [
      { '/.*/': ['/var\\(--color-(white|black|neutral-\\d+|[a-z]+-\\d{3})\\)/'] },
      { message: 'Use a semantic color token, not the raw palette, outside tokens.css.' },
    ],
    'scale-unlimited/declaration-strict-value': [
      [
        '/color$/',
        'fill',
        'font-size',
        'font-weight',
        'letter-spacing',
        '/^border-.*radius$/',
        '/^padding/',
        '/^margin/',
        '/gap$/',
      ],
      {
        ignoreValues: allowedValues,
        expandShorthand: true,
        message: 'Use a design token from src/styles/tokens.css instead of a raw "${value}" for "${property}".',
      },
    ],
  },
}
