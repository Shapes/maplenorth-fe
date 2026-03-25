import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        satoshi: ["Satoshi", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#FAF9F6",
        ink: "#1a1a1a",
        muted: "#999",
        border: "#e5e5e0",
        surface: "#f0f0eb",
        accent: "#4350f0",
      },
    },
  },
  plugins: [],
};

export default config;
