/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
        display: ["Space Grotesk", "sans-serif"],
      },
      colors: {
        void: "#05060f",
        surface: "#0b0d1a",
        "surface-card": "rgba(13, 16, 35, 0.65)",
        "surface-elevated": "#13162b",
        "primary-violet": "#7c3aed",
        "primary-cyan": "#06b6d4",
        "accent-coral": "#f97316",
        "text-primary": "#e6e8f0",
        "text-secondary": "#8b92a8",
        "text-muted": "#525870",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.25", transform: "scale(1)" },
          "50%": { opacity: "0.45", transform: "scale(1.08)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        "pulse-glow": "pulse-glow 8s ease-in-out infinite",
        shimmer: "shimmer 3s ease-in-out infinite",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};
