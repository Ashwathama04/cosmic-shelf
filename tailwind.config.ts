import type { Config } from "tailwindcss"
import forms from "@tailwindcss/forms"
import animate from "tailwindcss-animate"
import plugin from "tailwindcss/plugin"

const config = {
  darkMode: ["class"],

  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        "2xl": "1400px",
      },
    },

    extend: {
      fontFamily: {
        display: [
          "var(--font-geist-sans)",
          "system-ui",
          "sans-serif",
        ],
        body: [
          "var(--font-geist-mono)",
          "ui-monospace",
          "monospace",
        ],
      },

      colors: {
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

        cosmic: {
          deep: "#0a0a2e",
          navy: "#1a1a3e",
          indigo: "#2d1b4e",
          violet: "#4a2c6a",
          cyan: "#6dd5ed",
          gold: "#d4a853",
          amber: "#ffb84d",
          red: "#ef4444",
          muted: "#94a3b8",
          foreground: "#f8fafc",
        },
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
            height:
              "var(--radix-accordion-content-height)",
          },
        },

        "accordion-up": {
          from: {
            height:
              "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },

        float: {
          "0%, 100%": {
            transform: "translateY(0)",
          },
          "50%": {
            transform: "translateY(-20px)",
          },
        },

        orbit: {
          "0%": {
            transform: "rotate(0deg)",
          },
          "100%": {
            transform: "rotate(360deg)",
          },
        },

        "fade-in-up": {
          from: {
            opacity: "0",
            transform: "translateY(20px)",
          },
          to: {
            opacity: "1",
            transform: "translateY(0)",
          },
        },

        "fade-in": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },

        shine: {
          "0%": {
            backgroundPosition: "0% 50%",
          },
          "100%": {
            backgroundPosition: "100% 50%",
          },
        },

        "shoot-star": {
          "0%": {
            opacity: "1",
            transform: "translateX(0) translateY(0)",
          },
          "100%": {
            opacity: "0",
            transform:
              "translateX(80vw) translateY(-80vh)",
          },
        },

        "fade-in-slow": {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },

        "orbital-slow": {
          "0%": {
            transform: "rotate(0deg) scale(1)",
          },
          "100%": {
            transform: "rotate(360deg) scale(1.2)",
          },
        },

        "glow-pulse": {
          "0%, 100%": {
            opacity: "1",
          },
          "50%": {
            opacity: "0.5",
          },
        },

        "float-slow": {
          "0%, 100%": {
            transform: "translateY(0) translateX(0)",
          },
          "50%": {
            transform:
              "translateY(-30px) translateX(30px)",
          },
        },
      },

      animation: {
        "accordion-down":
          "accordion-down 0.2s ease-out",
        "accordion-up":
          "accordion-up 0.2s ease-out",
        float: "float 6s ease-in-out infinite",
        orbit: "orbit 20s linear infinite",
        "fade-in-up":
          "fade-in-up 0.6s ease-out forwards",
        "fade-in":
          "fade-in 0.4s ease-out forwards",
        shine: "shine 3s ease-in-out infinite",
        "shoot-star":
          "shoot-star 2s ease-out infinite",
        "fade-in-slow":
          "fade-in-slow 1s ease-out forwards",
        "orbital-slow":
          "orbital-slow 30s linear infinite",
        "glow-pulse":
          "glow-pulse 4s ease-in-out infinite",
        "float-slow":
          "float-slow 8s ease-in-out infinite",
      },
    },
  },

  plugins: [
    forms,
    animate,

    plugin(({ addUtilities }) => {
      addUtilities({
        ".bg-grid-pattern": {
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 32 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h7v7H0V0zm25 16h-7v7h7V16zM3 3h26v2H3V3zm3 3h20v2H3V3z' fill='%236dd5ed' opacity='0.12'/%3E%3C/svg%3E\")",
          backgroundSize: "32px 32px",
        },
      })
    }),
  ],
} satisfies Config

export default config