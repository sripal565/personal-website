import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        graphite: {
          50: "#f7f8fa",
          100: "#eef0f3",
          200: "#dfe3e8",
          500: "#667085",
          700: "#344054",
          900: "#101828"
        }
      },
      boxShadow: {
        soft: "0 24px 70px -30px rgba(16, 24, 40, 0.22)",
        hairline: "0 1px 0 rgba(16, 24, 40, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
