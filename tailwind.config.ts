import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        navy: {
          50: "#f4f7fb",
          100: "#e4ebf5",
          200: "#c5d4e8",
          300: "#9bb3d4",
          400: "#6b8ab8",
          500: "#4a6a9a",
          600: "#3a5480",
          700: "#2d4266",
          800: "#122033",
          900: "#0a1828",
          950: "#07182C",
        },
        yellow: {
          DEFAULT: "#FFD400",
          400: "#FFE44D",
          500: "#FFD400",
          600: "#E6C000",
        },
        mist: "#F5F7F9",
        canvas: "#FCFCFA",
        ink: "#101828",
        slate: "#667085",
        mamta: {
          green: "#087F23",
          forest: "#063D25",
          navy: "#071C32",
          sun: "#FFC107",
          foam: "#F6FAF7",
          ink: "#14251C",
          mute: "#64748B",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
      },
      fontFamily: {
        sans: [
          '"Plus Jakarta Sans"',
          '"Hind"',
          '"Noto Sans Devanagari"',
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        hind: ['"Hind"', '"Noto Sans Devanagari"', '"Plus Jakarta Sans"', "sans-serif"],
        display: ['"Hind"', '"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        site: "75rem",
      },
      boxShadow: {
        glow: "0 0 24px rgba(255, 212, 0, 0.35)",
        card: "0 10px 30px rgba(7, 24, 44, 0.06)",
        "card-hover": "0 16px 40px rgba(7, 24, 44, 0.12)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        glow: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        "sun-pulse": {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.9" },
        },
        flow: {
          to: { strokeDashoffset: "-28" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-up": "fade-up 0.6s ease-out both",
        glow: "glow 2.8s ease-in-out infinite",
        "sun-pulse": "sun-pulse 5s ease-in-out infinite",
        flow: "flow 1.1s linear infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
