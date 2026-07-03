import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18212f",
        paper: "#f7f3ec",
        mist: "#ebe7de",
        jade: "#1f7a6b",
        coral: "#d86446",
        gold: "#c78b2d"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(24, 33, 47, 0.10)",
        lift: "0 10px 24px rgba(24, 33, 47, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
