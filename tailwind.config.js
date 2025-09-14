// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {},
//   },
//   plugins: [],
// }
// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // adjust to your project layout
    "./public/index.html",
  ],
  theme: {
    extend: {
      keyframes: {
        'toy-shake': {
          '0%': { transform: 'translateY(0) rotate(0deg)' },
          '20%': { transform: 'translateY(-3px) rotate(-4deg)' },
          '40%': { transform: 'translateY(0) rotate(3deg)' },
          '60%': { transform: 'translateY(-2px) rotate(-2deg)' },
          '80%': { transform: 'translateY(0) rotate(1deg)' },
          '100%': { transform: 'translateY(0) rotate(0deg)' },
        },
      },
      animation: {
        'toy-shake': 'toy-shake 1.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

