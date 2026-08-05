/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f0f4ff",
          100: "#dbe4ff",
          300: "#a3b8ff",
          500: "#5b6cff",
          600: "#4353f0",
          700: "#3540c4",
          900: "#1c2166",
        },
        accent: {
          500: "#22d3c5",
          600: "#0fb8ab",
        },
        ink: {
          900: "#0b0c14",
          800: "#12131f",
          700: "#1a1c2b",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Clash Display", "Inter", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 20%, rgba(91,108,255,0.25), transparent 40%), radial-gradient(circle at 80% 30%, rgba(34,211,197,0.2), transparent 40%)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(91,108,255,0.35)",
        card: "0 10px 40px -10px rgba(0,0,0,0.3)",
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        floaty: "floaty 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
