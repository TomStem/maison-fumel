module.exports = {
content: [
    "./components/**/*.{vue,js,ts,jsx,tsx}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./app.vue"
  ],
  theme: {
    extend: {
      screens: {
        // Mobile Portrait (default, no prefix needed)
        // Mobile Landscape
        'mobile-ls': '480px',

        // Tablet Portrait
        'tablet-pt': '768px',

        // Tablet Landscape / Small Laptops
        'tablet-ls': '1024px',

        // Desktop / Standard Laptops
        'desktop': '1280px',

        // Large Desktop
        'desktop-lg': '1536px',
      },
      colors: {
        butter: '#fdf6df',
        'butter-line': '#e6d3a3',
        shutter: '#93a9c6',
        ink: '#2f4766',
        'ink-soft': '#4a6487',
        'nav-text': '#14243d',
        copy: '#263246',
        muted: '#5d6878',
        stone: '#e8dfc9',
        hairline: '#e6e2d6',
        ice: '#e9eef6',
        'icon-blue': '#6f8bb0',
        emblem: '#0b357f',
        available: '#dfeeda',
        option: '#f7e6ae',
        'option-line': '#b5922f',
        booked: '#eeb3a3',
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.5s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      fontSize: {
        xs: ['0.75rem', '1.5'],
        sm: ['0.875rem', '1.5'],
      },
      boxShadow: {
        card: '0 8px 22px rgba(47,71,102,.12)',
        photo: '0 10px 24px rgba(47,71,102,.2)',
        emblem: '0 6px 14px rgba(47,71,102,.16)',
      },
      borderRadius: {
        card: '14px',
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
        serif: ["Fraunces", "serif"],
        display: ["Bebas Neue", "Montserrat", "sans-serif"],
        handwriting: ["Patrick Hand", "cursive"],
      },
    },
  },
  plugins: [],
};