import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface:        "#080b18",
        "surface-alt":  "#0c1028",
        card:           "#10132a",
        "card-hover":   "#13173a",
        accent:         "#5A59AB",
        "accent-hover": "#7270c4",
        "accent-light": "#9291d4",
        content:        "#dde4f7",
        "content-muted":"#8899bb",
        subtle:         "#3d4f72",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body:    ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        sm: "8px",
        md: "18px",
        lg: "24px",
      },
      keyframes: {
        rotateTitles: {
          "0%,20%":   { transform: "translateY(0)" },
          "33%,53%":  { transform: "translateY(-2.125rem)" },
          "66%,86%":  { transform: "translateY(-4.25rem)" },
          "99%,100%": { transform: "translateY(0)" },
        },
        cardEnter: {
          from: { opacity: "0", transform: "translateY(10px) scale(0.97)" },
          to:   { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        pulseDot: {
          "0%,100%": { opacity: "1", transform: "scale(1)" },
          "50%":     { opacity: "0.4", transform: "scale(0.7)" },
        },
      },
      animation: {
        "rotate-titles": "rotateTitles 7.5s ease-in-out infinite",
        "card-enter":    "cardEnter 0.4s ease-out",
        "pulse-dot":     "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
