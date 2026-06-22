import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Twilight base — the "standing at a crossroads at dusk" feeling
        ink: {
          900: "#08070F", // deepest background
          800: "#0E0B1A", // page background
          700: "#16131F", // raised surface
          600: "#1C1830", // card surface
          500: "#241F3A", // hover surface
          400: "#2E2748", // border
        },
        text: {
          primary: "#F5F3FF",
          secondary: "#B4ACD0",
          muted: "#7E7699",
        },
        // Primary brand — luminous violet (CTAs, focus)
        brand: {
          primary: "#8B5CF6",
          secondary: "#7C3AED",
          glow: "#A78BFA",
        },
        // The three paths — each future self owns a color
        path: {
          amber: "#F5B544",
          "amber-soft": "#7A5A1E",
          teal: "#2DD4BF",
          "teal-soft": "#1A5A54",
          rose: "#FB7185",
          "rose-soft": "#7A2E3E",
        },
        status: {
          listening: "#60A5FA",
          speaking: "#2DD4BF",
          error: "#F87171",
        },
      },
      fontFamily: {
        sans: ["ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["ui-sans-serif", "system-ui", "Segoe UI", "sans-serif"],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      borderRadius: {
        card: "1.5rem",
        button: "0.875rem",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 10px 40px rgba(0,0,0,0.45)",
        "card-hover": "0 20px 60px rgba(0,0,0,0.55)",
        button: "0 6px 20px rgba(139,92,246,0.35)",
        "glow-amber": "0 0 40px rgba(245,181,68,0.35)",
        "glow-teal": "0 0 40px rgba(45,212,191,0.35)",
        "glow-rose": "0 0 40px rgba(251,113,133,0.35)",
        "glow-brand": "0 0 40px rgba(139,92,246,0.4)",
        focus: "0 0 0 4px rgba(139,92,246,0.45)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)",
        "amber-gradient": "linear-gradient(135deg, #F5B544 0%, #D97706 100%)",
        "teal-gradient": "linear-gradient(135deg, #2DD4BF 0%, #0E9F8E 100%)",
        "rose-gradient": "linear-gradient(135deg, #FB7185 0%, #E11D6B 100%)",
        twilight:
          "radial-gradient(1200px 600px at 50% -10%, rgba(139,92,246,0.18), transparent 60%), radial-gradient(900px 500px at 90% 10%, rgba(45,212,191,0.10), transparent 55%), radial-gradient(900px 500px at 5% 30%, rgba(251,113,133,0.10), transparent 55%)",
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out both",
        "slide-up": "slideUp 0.5s cubic-bezier(0.22,1,0.36,1) both",
        "pulse-slow": "pulse 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.2s linear infinite",
        "pulse-ring": "pulseRing 1.6s cubic-bezier(0.4,0,0.6,1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(28px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
