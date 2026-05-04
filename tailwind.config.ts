import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sand: "#F5EBDD",
        cream: "#FBF6EE",
        clay: "#C95A3A",
        terra: "#8C2A1A",
        jungle: "#1F4636",
        moss: "#3A6E54",
        gold: "#D9A441",
        ink: "#1A1410",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
