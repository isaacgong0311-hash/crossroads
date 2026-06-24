import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Ink on deep paper — a warm near-black, like dusk on old letterpaper
        ink: {
          900: "#0A0908", // deepest
          800: "#100E0C", // page background (warm near-black)
          700: "#16130F", // raised surface
          600: "#1C1813", // card surface
          500: "#241F18", // hover surface
          400: "#332C22", // hairline border (warm)
        },
        text: {
          primary: "#F3ECDD", // warm bone
          secondary: "#B7AE9C", // warm grey
          muted: "#857C6C",
        },
        // Accent through-line — ochre ink, not neon
        brand: {
          primary: "#C99A4B",
          secondary: "#A87E37",
          glow: "#E3B86A",
        },
        // The three paths — each future self owns an editorial ink
        path: {
          amber: "#E0A24A", // ochre
          "amber-soft": "#4A3A1E",
          teal: "#6FB39A", // pine
          "teal-soft": "#2A3F37",
          rose: "#CE7178", // oxblood rose
          "rose-soft": "#43282B",
        },
        status: {
          listening: "#7BA6C9",
          speaking: "#6FB39A",
          error: "#D88A6A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
        display: ["var(--font-fraunces)", "Georgia", "Cambria", "serif"],
        serif: ["var(--font-fraunces)", "Georgia", "Cambria", "Times New Roman", "serif"],
      },
      borderRadius: {
        card: "1.5rem",
        button: "0.875rem",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 12px 40px rgba(0,0,0,0.5)",
        "card-hover": "0 22px 60px rgba(0,0,0,0.6)",
        button: "0 2px 0 rgba(0,0,0,0.5)",
        "glow-amber": "0 14px 40px -18px rgba(224,162,74,0.55)",
        "glow-teal": "0 14px 40px -18px rgba(111,179,154,0.55)",
        "glow-rose": "0 14px 40px -18px rgba(206,113,120,0.55)",
        "glow-brand": "0 14px 40px -18px rgba(201,154,75,0.5)",
        focus: "0 0 0 3px rgba(201,154,75,0.5)",
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(180deg, #D8AE62 0%, #C99A4B 100%)",
        "amber-gradient": "linear-gradient(180deg, #E0A24A 0%, #B97F2E 100%)",
        "teal-gradient": "linear-gradient(180deg, #6FB39A 0%, #4C8770 100%)",
        "rose-gradient": "linear-gradient(180deg, #CE7178 0%, #A8505A 100%)",
        twilight:
          "radial-gradient(1100px 560px at 50% -14%, rgba(201,154,75,0.10), transparent 62%), radial-gradient(820px 460px at 92% 8%, rgba(111,179,154,0.06), transparent 58%), radial-gradient(820px 460px at 4% 30%, rgba(206,113,120,0.06), transparent 58%)",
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
