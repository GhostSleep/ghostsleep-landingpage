// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        background: "#0e0d11",     // Anthrazit-Schwarz
        primary: "#2C2454",        // Mystisches Lila
        text: "#CFCFCF",           // Silber-Hellgrau
        ghostwhite: "#ffffff",     // Für Buttons & Headlines
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  darkMode: "class", // optional
  plugins: [],
};
