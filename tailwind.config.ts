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
        cream: {
          50: "#FDFCFA",
          100: "#FAF9F6",
          200: "#F5F0EB",
          300: "#EDE6DE",
        },
        gold: {
          300: "#E8D5A3",
          400: "#D4B896",
          500: "#C9A96E",
          600: "#B08D4F",
        },
        blush: {
          100: "#F8F0ED",
          200: "#F0E0D8",
          300: "#E8D5D0",
          400: "#D4A89A",
        },
        charcoal: {
          800: "#3D3D3D",
          900: "#2C2C2C",
          950: "#1A1A1A",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease-out forwards",
        "slide-up": "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
