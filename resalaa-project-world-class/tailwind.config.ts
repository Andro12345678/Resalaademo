import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        resalaa: {
          navy: "#07112A",
          midnight: "#0B1533",
          blue: "#123D91",
          red: "#E63946",
          white: "#F8FAFC",
          glass: "rgba(255,255,255,0.08)",
          muted: "rgba(248,250,252,0.72)"
        }
      },
      fontFamily: {
        arabic: ["var(--font-cairo)", "var(--font-alexandria)", "var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-alexandria)", "var(--font-cairo)", "var(--font-inter)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 42px rgba(230, 57, 70, 0.22)",
        glass: "0 18px 56px rgba(2, 8, 23, 0.24)",
        "navy-glow": "0 24px 80px rgba(2, 8, 23, 0.35)"
      },
      keyframes: {
        shine: {
          "0%": { transform: "translateX(120%) skewX(-16deg)" },
          "100%": { transform: "translateX(-160%) skewX(-16deg)" }
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(50%)" }
        }
      },
      animation: {
        shine: "shine 2.8s ease-in-out infinite",
        marquee: "marquee 44s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
