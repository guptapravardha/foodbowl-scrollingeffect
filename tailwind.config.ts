import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Core palette — named, not generic "primary/secondary", so usage
        // in components stays self-documenting.
        brown: {
          950: "#22140E", // base background
          900: "#2B1A12", // raised panels / navbar blur tint
          800: "#3A241A", // hairline dividers on dark
        },
        beige: {
          300: "#E7D7BE", // bright beige for small UI accents
          400: "#C9A879", // warm beige — the giant wordmark texture
          500: "#A98655", // beige used at lower opacity / pressed states
        },
        cream: {
          100: "#F6EEE3", // primary headline / body text on dark
          300: "#D9CBB8", // secondary / muted text on dark
        },
        rajma: {
          500: "#9C3324", // accent — active dot, underline, focus ring
          600: "#7E2A1E", // deeper accent for hovers
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.32em",
      },
      keyframes: {
        steamRise: {
          "0%": { transform: "translateY(0) scaleX(1)", opacity: "0" },
          "20%": { opacity: "0.55" },
          "100%": { transform: "translateY(-46px) scaleX(1.25)", opacity: "0" },
        },
      },
      animation: {
        steamRise: "steamRise 3.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
