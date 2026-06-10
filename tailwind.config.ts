import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#08263a",
        portfolio: "#7fa6c0",
        powder: "#dcecf3",
        electric: "#7fa6c0",
        cloud: "#f7f9f8"
      },
      fontFamily: {
        sans: ["Inter", "Arial", "Helvetica", "system-ui", "sans-serif"],
        display: ["Inter", "Arial", "Helvetica", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(14, 165, 233, 0.22)",
        soft: "0 18px 60px rgba(16, 36, 55, 0.12)"
      },
      backgroundImage: {
        "sky-radial":
          "radial-gradient(circle at 50% 0%, rgba(125, 211, 252, 0.35), transparent 42%)"
      }
    }
  },
  plugins: []
};

export default config;
