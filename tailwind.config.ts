import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sora: ["var(--font-sora)", "Sora", "sans-serif"],
      },
      colors: {
        cef: {
          dark: "#065C37",
          mid: "#0A7A4B",
          light: "#E8F7F0",
          gold: "#F5A623",
          bg: "#F5F7F6",
          border: "#D8E8E2",
        },
      },
    },
  },
  plugins: [],
};
export default config;