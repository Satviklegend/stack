import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        surface: "#f5f2eb",
        ink: "#111111",
        clay: "#d9c9b6",
        accent: "#d97706",
        accentSoft: "#fbbf24",
        forest: "#355e3b",
        slate: "#667085"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(17, 17, 17, 0.08)"
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        appear: "appear 0.6s ease forwards"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" }
        },
        appear: {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
