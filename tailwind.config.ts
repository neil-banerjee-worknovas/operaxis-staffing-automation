import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        xl: '1rem',
        '2xl': '1.25rem',
      },
      boxShadow: {
        card: '0 6px 24px rgba(2, 6, 23, 0.06)',
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
        // BRAND-COMPLIANT WORKNOVAS COLORS
        wn: {
          blue: '#0D47A1',        // FIXED: Now matches brand
          text: '#000000',     // FIXED: Pure black
          subtle: 'rgba(13, 71, 161, 0.6)',           // Brand blue with opacity
          surface: '#FFFFFF',           // FIXED: Pure white
          border: 'rgba(13, 71, 161, 0.2)',           // Brand blue border
          mute: 'rgba(13, 71, 161, 0.05)',            // Very light brand blue
          green: '#22c55e',       // FIXED: Use proper green color for strengths
        },
        // BRAND-COMPLIANT COLOR SCALE
        brand: {
          50: "rgba(13, 71, 161, 0.05)",   // Very light blue
          100: "rgba(13, 71, 161, 0.1)",   // Light blue
          200: "rgba(13, 71, 161, 0.2)",   // Light blue
          300: "rgba(13, 71, 161, 0.3)",   // Medium light blue
          400: "rgba(13, 71, 161, 0.6)",   // Medium blue
          500: "rgba(13, 71, 161, 0.8)",   // Strong blue
          600: "#0D47A1",  // FIXED: Exact brand blue
          700: "rgba(13, 71, 161, 1.2)",   // Darker blue (computed)
          800: "rgba(10, 57, 129, 1)",     // Much darker blue
          900: "rgba(8, 47, 107, 1)"       // Darkest blue
        },
        // SIMPLIFIED BRAND SYSTEM
        ink: "#000000",     // FIXED: Pure black
        white: "#FFFFFF",            // Pure white
        surface: "#FFFFFF",          // FIXED: White surfaces
        line: "rgba(13, 71, 161, 0.2)",            // Brand blue borders
        success: "#0D47A1",    // FIXED: Use brand blue
        warning: "rgba(13, 71, 161, 0.8)",         // Brand blue for warnings
        danger: "#0D47A1",     // FIXED: Use brand blue
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"],
        mono: ["var(--font-mono)"],
        sora: ["var(--font-sora)"],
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;