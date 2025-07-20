/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#fdfdfc',
        foreground: '#1a1a1a',
        muted: '#f3f4f6',
        subtle: '#e5e7eb',
        primary: '#3b82f6',
        'primary-hover': '#2563eb',
        secondary: '#e2e8f0',
        'secondary-foreground': '#1a202c',
      }
    },
  },
  plugins: [],
}
