import type { Config } from 'tailwindcss'
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: { extend: {
    colors: { onyx: '#171514', ivory: '#F4EFE7', gold: '#B69A70', mocha: '#80675C', nude: '#D9C7B5' },
    fontFamily: { display: ['"Cormorant Garamond"', 'serif'], body: ['Montserrat', 'sans-serif'], accent: ['"Playfair Display"', 'serif'] }
  } }, plugins: []
} satisfies Config
