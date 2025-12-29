/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'neon-blue': '#00f2ff',
        'neon-purple': '#bc13fe',
        'dark-bg': '#0a0b1e',
        'glass': 'rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #0a0b1e 0%, #1a1b3a 100%)',
        'gradient-neon': 'linear-gradient(90deg, #00f2ff 0%, #bc13fe 100%)',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
