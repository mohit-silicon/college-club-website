/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        secondary: "#0B0B2B",      // Deep midnight navy canvas
        primary: "#00BFFF",        // Electric sky blue
        accent: "#00FFFF",         // Neon cyan
        cyber: {
          950: "#060618",
          900: "#0B0B2B",
          800: "#131342",
          700: "#1E1E5C",
        },
      },
      boxShadow: {
        "neon": "0 0 15px rgba(0, 191, 255, 0.4)",
        "neon-lg": "0 0 30px rgba(0, 255, 255, 0.45)",
      },
    },
  },
  plugins: [],
};

