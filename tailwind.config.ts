import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "rgb(var(--surface) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
        violet: "rgb(var(--violet) / <alpha-value>)",
        ink: "rgb(var(--ink) / <alpha-value>)",
        paper: "rgb(var(--paper) / <alpha-value>)",
        cobalt: "rgb(var(--cobalt) / <alpha-value>)",
        clay: "rgb(var(--clay) / <alpha-value>)",
      },
      maxWidth: { content: "82rem" },
      boxShadow: { glow: "0 20px 70px rgba(45, 78, 255, 0.18)" },
    },
  },
  plugins: [],
};

export default config;
