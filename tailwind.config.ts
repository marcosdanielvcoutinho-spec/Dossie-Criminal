import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        criminal: {
          bg: "#f4f1ec",
          panel: "#fffdf9",
          ink: "#201a17",
          muted: "#7d7068",
          wine: "#6d1f1f",
          dark: "#171412",
          line: "#e8ded6"
        }
      }
    }
  },
  plugins: []
};

export default config;