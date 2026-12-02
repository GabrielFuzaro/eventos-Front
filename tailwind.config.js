/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F7F5',
        paper: '#FFFFFF',
        subtle: '#EFEFEC',
        line: '#E2E4DF',
        ink: '#111916',
        muted: '#55605B',
        brand: {
          DEFAULT: '#0F6A53',
          hover: '#0B5240',
          active: '#083D30',
          deep: '#0B2921',
          soft: '#E6F3EF',
          border: '#B7DDD1',
        },
        ochre: {
          DEFAULT: '#B4690E',
          soft: '#FDF4E7',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        panel: '16px',
        ticket: '20px',
      },
      height: {
        control: '42px',
        'control-lg': '48px',
      },
      minHeight: {
        control: '42px',
        'control-lg': '48px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(17, 25, 22, 0.04), 0 4px 12px -2px rgba(17, 25, 22, 0.04)',
        float: '0 12px 32px -8px rgba(17, 25, 22, 0.14)',
      },
    },
  },
  plugins: [],
};
