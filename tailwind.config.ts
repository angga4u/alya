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
        pink: {
          50: "#fff0f6",
          100: "#ffd6e7",
          200: "#ffadd2",
          300: "#ff85ba",
          400: "#f759a4",
          500: "#eb2f96",
          600: "#c41d7f",
          700: "#9e1068",
          800: "#780650",
          900: "#520339",
        },
        cream: "#fff8f9",
        blush: "#ffe4ef",
        rose: "#ff6fa3",
        bubblegum: "#ff85c0",
        cotton: "#ffc2d1",
        petal: "#ffb3cc",
      },
      fontFamily: {
        display: ["'Pacifico'", "cursive"],
        cute: ["'Nunito'", "sans-serif"],
        body: ["'Quicksand'", "sans-serif"],
      },
      animation: {
        float: "float 3s ease-in-out infinite",
        wiggle: "wiggle 0.5s ease-in-out infinite",
        bounce: "bounce 1s infinite",
        sparkle: "sparkle 1.5s ease-in-out infinite",
        "slide-in": "slideIn 0.5s ease-out",
        "fade-up": "fadeUp 0.6s ease-out",
        heartbeat: "heartbeat 1.5s ease-in-out infinite",
        spin: "spin 3s linear infinite",
        "bg-slide": "bgSlide 0.7s ease-in-out",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-15px)" },
        },
        wiggle: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
        sparkle: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.5", transform: "scale(1.2)" },
        },
        slideIn: {
          from: { transform: "translateX(-100%)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        fadeUp: {
          from: { transform: "translateY(30px)", opacity: "0" },
          to: { transform: "translateY(0)", opacity: "1" },
        },
        heartbeat: {
          "0%, 100%": { transform: "scale(1)" },
          "14%": { transform: "scale(1.15)" },
          "28%": { transform: "scale(1)" },
          "42%": { transform: "scale(1.15)" },
          "70%": { transform: "scale(1)" },
        },
        bgSlide: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      backgroundImage: {
        "pink-gradient": "linear-gradient(135deg, #ff85c0 0%, #ffb3cc 50%, #ffe4ef 100%)",
        "deep-pink": "linear-gradient(135deg, #f759a4 0%, #ff85ba 50%, #ffadd2 100%)",
        "candy": "linear-gradient(135deg, #ff6fa3 0%, #ffb3cc 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
