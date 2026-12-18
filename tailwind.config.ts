import type { Config } from 'tailwindcss';
export default { content: ['./app/**/*.tsx','./components/**/*.tsx'],
  theme: { extend: { colors: { ink: '#0F172A', canvas: '#f4f5f8' }, fontFamily: { sans: ['var(--font-inter)','system-ui','sans-serif'] } } },
  plugins: [] } satisfies Config;
