import type { Config } from 'tailwindcss';

/**
 * GLOBAL THEME — change these 3 colors and the whole site updates.
 * - BRAND        primary brand color (buttons, links, focus rings)
 * - ACCENT       CTA / action color (primary buttons, badges)
 * - HIGHLIGHT    tertiary color (decorative, gradients, service tags)
 *
 * The hex codes below are sampled directly from the brand logo at
 * `public/images/logo/logo_with_white_bg.png`:
 *   BRAND     = darkest navy "LIFE" letterform (#00276A)
 *   ACCENT    = bright sky cyan "COOL" / snowflake (#03B1EE)
 *   HIGHLIGHT = mid-tone blue from the AC-unit shadow (#005FB1)
 * Also exposed: `ink` (charcoal #374151) — taken from the logo wordmark.
 *
 * Tints/shades are auto-derived via Tailwind's color opacity utilities.
 * Components consume them via `bg-brand`, `text-accent`, `border-highlight`.
 */
const BRAND = '#00276A';      // logo "LIFE" deepest navy
const ACCENT = '#03B1EE';     // logo "COOL" bright sky cyan (was orange)
const HIGHLIGHT = '#005FB1';  // logo AC-unit mid blue
const INK = '#374151';        // logo charcoal wordmark

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: BRAND,
          dark: '#001D4D',
          light: ACCENT,
          50: '#E8F0FB',
          100: '#C4D2EE',
          500: BRAND,
          600: '#001F55',
          700: '#001D4D',
        },
        accent: {
          DEFAULT: ACCENT,
          dark: '#02709C',
          50: '#E6F8FE',
          100: '#CCF0FD',
          500: ACCENT,
          600: '#028FC2',
          700: '#02709C',
        },
        highlight: {
          DEFAULT: HIGHLIGHT,
          dark: '#004793',
          50: '#E6EFFA',
          100: '#C9DBF1',
          500: HIGHLIGHT,
          600: '#004793',
        },
        // legacy aliases kept so existing component classes still resolve
        primary: { DEFAULT: BRAND, dark: '#001D4D', light: ACCENT, 50: '#E8F0FB', 100: '#C4D2EE', 500: BRAND, 600: '#001F55', 700: '#001D4D', 900: '#00143A' },
        // Charcoal from the logo wordmark.
        ink: {
          DEFAULT: INK,
          dark:   '#1F2937',
          light:  '#6B7280',
          50:     '#F9FAFB',
          100:    '#F3F4F6',
          500:    '#6B7280',
          700:    INK,
          900:    '#1F2937',
        },
        secondary: { DEFAULT: ACCENT, dark: '#028FC2' },
        sky: { 50: '#E6F8FE', 100: '#CCF0FD', 200: '#99E1FB', 300: '#66D2F9', 400: '#33C3F7', 500: ACCENT, 600: '#028FC2', 700: '#02709C', 800: '#015275', 900: '#01354E' },
        cool: { 50: '#E6F8FE', 100: '#CCF0FD', 500: ACCENT, 600: '#028FC2', 700: '#02709C', 900: '#01354E' },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px rgba(0,0,0,0.05)',
        md: '0 4px 6px rgba(0,0,0,0.07)',
        lg: '0 10px 25px rgba(0,0,0,0.1)',
        xl: '0 20px 40px rgba(0,0,0,0.12)',
        brand: '0 8px 20px rgba(0,39,106,0.3)',
        accent: '0 8px 20px rgba(3,177,238,0.3)',
        highlight: '0 8px 20px rgba(0,95,177,0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'slide-down': 'slideDown 0.5s ease-out',
        'slide-in-right': 'slideInRight 0.5s ease-out',
        'slide-in-left': 'slideInLeft 0.5s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        shimmer: 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
        float: 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideUp: { '0%': { opacity: '0', transform: 'translateY(20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideDown: { '0%': { opacity: '0', transform: 'translateY(-20px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
        slideInRight: { '0%': { opacity: '0', transform: 'translateX(20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        slideInLeft: { '0%': { opacity: '0', transform: 'translateX(-20px)' }, '100%': { opacity: '1', transform: 'translateX(0)' } },
        scaleIn: { '0%': { opacity: '0', transform: 'scale(0.95)' }, '100%': { opacity: '1', transform: 'scale(1)' } },
        shimmer: { '0%': { backgroundPosition: '-1000px 0' }, '100%': { backgroundPosition: '1000px 0' } },
        pulseSoft: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.7' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
      backgroundImage: {
        'gradient-brand': `linear-gradient(135deg, ${ACCENT} 0%, ${BRAND} 100%)`,
        'gradient-accent': `linear-gradient(135deg, ${HIGHLIGHT} 0%, ${ACCENT} 100%)`,
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'shimmer-gradient': 'linear-gradient(90deg, #f0f9ff 0%, #e0f2fe 50%, #f0f9ff 100%)',
      },
    },
  },
  plugins: [],
};

export default config;