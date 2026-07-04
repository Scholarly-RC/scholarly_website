import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",
        "paper-raised": "var(--paper-raised)",
        "paper-raised-2": "var(--paper-raised-2)",
        ink: "var(--ink)",
        "ink-soft": "var(--ink-soft)",
        forest: {
          DEFAULT: "var(--forest)",
          deep: "var(--forest-deep)",
          mid: "var(--forest-mid)",
        },
        brass: {
          DEFAULT: "var(--brass)",
          bright: "var(--brass-bright)",
        },
        line: "var(--line)",
        "line-strong": "var(--line-strong)",
        "on-forest": "var(--on-forest)",
        "on-forest-soft": "var(--on-forest-soft)",
      },
      fontFamily: {
        display: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
