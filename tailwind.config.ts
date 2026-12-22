import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#0A3673",
          dark: "#072550",
          accent: "#1D5CA8",
          light: "#EAF1FB",
        },
        surface: {
          DEFAULT: "#FFFFFF",
          muted: "#F4F6F9",
        },
        ink: {
          primary: "#0F172A",
          secondary: "#475569",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 4px 24px -6px rgba(10, 54, 115, 0.08)",
        cardHover: "0 16px 36px -12px rgba(10, 54, 115, 0.16)",
      },
    },
  },
  plugins: [],
};

export default config;
