/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0E11",
        "ink-2": "#12161B",
        manila: "#C9A66B",
        paper: "#EDE8DC",
        stamp: "#B3312C",
        terminal: "#5C8A63",
        redact: "#15181C",
      },
      fontFamily: {
        type: ["'Special Elite'", "cursive"],
        mono: ["'IBM Plex Mono'", "monospace"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
