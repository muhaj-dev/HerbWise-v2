import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Manrope", "system-ui", "sans-serif"],
      },
      colors: {
        primary: {
          DEFAULT: "#13ec37",
          50: "#edfff1",
          100: "#d5ffe0",
          200: "#aeffc3",
          300: "#6fff96",
          400: "#33f462",
          500: "#13ec37",
          600: "#07b827",
          700: "#0a9022",
          800: "#0e7120",
          900: "#0e5d1e",
          950: "#01340d",
        },
        dark: {
          DEFAULT: "#0a0a0a",
          50: "#f6f6f6",
          100: "#e7e7e7",
          200: "#d1d1d1",
          300: "#b0b0b0",
          400: "#888888",
          500: "#6d6d6d",
          600: "#5d5d5d",
          700: "#4f4f4f",
          800: "#454545",
          900: "#3d3d3d",
          950: "#1a1a1a",
        },
        surface: {
          DEFAULT: "#111111",
          light: "#1a1a1a",
          lighter: "#222222",
          border: "#2a2a2a",
        },
      },
      borderRadius: {
        DEFAULT: "8px",
      },
    },
  },
  plugins: [],
};

export default config;
