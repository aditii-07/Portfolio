/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F6F1EA",
        surface: "#FCF9F4",
        ink: "#302730",
        inkMuted: "#6A5D68",
        lead: "#493B46",
        lavender: "#B8A6DB",
        rose: "#DA8AA7",
        terracotta: "#C87A65",
        amber: "#E3A33B",
        gold: "#F1C453",
      },
      fontFamily: {
        mono: ["'Fira Code'", "monospace"],
        script: ["'Agustina'", "'Sacramento'", "cursive"],
      },
    },
  },
  plugins: [],
};
