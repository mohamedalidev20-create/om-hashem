import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: "#1a1a1a",
        gold: "#c9a227",
        cream: "#f5efe6",
        brandred: "#b33a3a",
        wa: "#25D366",
        muted: "#6b6b6b",
      },
      fontFamily: {
        cairo: ["var(--font-cairo)", "sans-serif"],
      },
      maxWidth: {
        container: "1280px",
      },
      keyframes: {
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.85" },
        },
      },
      animation: {
        "pulse-soft": "pulse-soft 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
