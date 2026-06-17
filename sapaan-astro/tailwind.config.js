/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#863BFF',        // brand indigo-violet (logo)
        'primary-dark': '#6A1FE0', // deeper, for accent text on white
        'primary-light': '#A26BFF',// lighter
        accent: '#A78BFA',         // soft violet
        'accent-dark': '#8B5CF6',
        background: '#FAF9FF',     // near-white, faint cool tint
        surface: '#FFFFFF',        // white cards
        ink: '#1E1633',           // dark violet-charcoal
        muted: '#6B6680',         // violet-gray
        divider: '#EAE7F7',       // light violet divider
        deep: '#160B2E',          // very dark violet — overlays only
        stone: '#F1EEFC',         // soft violet panel (light section)
        'stone-ink': '#2A2147',
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
        '7xl': '4rem',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'blink': 'blink 1s step-end infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}
