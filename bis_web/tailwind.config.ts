import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
    extend: {
      fontFamily: {
        sans: [
          "var(--font-ux4g-sans)",
          "var(--font-geist-sans)",
          "Noto Sans",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
        display: [
          "var(--font-ux4g-display)",
          "var(--font-ux4g-sans)",
          "Noto Sans Display",
          "Noto Sans",
          "sans-serif",
        ],
        mono: ["var(--font-geist-mono)", "Consolas", "monospace"],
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
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        /* Institutional Blue Portal Palette (National Portal / UX4G Aligned) */
        ux4g: {
          primary: {
            50: "#EEF3F8",
            100: "#DCE6F1",
            200: "#B8CDE3",
            300: "#8FB1D4",
            400: "#5C89B6",
            500: "#315F8C",
            600: "#173B65",
            700: "#173B65",
            800: "#123054",
            900: "#0F2947",
            950: "#0A1D33",
          },
          secondary: {
            50: "#FFFBEB",
            100: "#FEF3C7",
            400: "#D9A441",
            500: "#D9A441",
            600: "#8A5A00",
            700: "#78350F",
          },
          neutral: {
            0: "#FFFFFF",
            50: "#F8FAFC",
            100: "#F3F5F7",
            200: "#D5DCE4",
            300: "#CBD5E1",
            400: "#94A3B8",
            500: "#64748B",
            600: "#4F6070",
            700: "#334155",
            800: "#263746",
            900: "#263746",
            950: "#0F2947",
          },
          green: {
            50: "#ECFDF3",
            100: "#D1FAE5",
            300: "#86EFAC",
            600: "#116B2D",
            700: "#116B2D",
            800: "#0D5423",
          },
          red: {
            50: "#FEF2F2",
            100: "#FEE2E2",
            300: "#FCA5A5",
            600: "#B91C1C",
            700: "#B91C1C",
            800: "#991B1B",
          },
          orange: {
            50: "#FFFBEB",
            100: "#FEF3C7",
            300: "#FCD34D",
            600: "#B45309",
            700: "#8A4B00",
            800: "#8A4B00",
            900: "#78350F",
          },
          blue: {
            50: "#F5FAFF",
            100: "#E7F2FF",
            700: "#1157CE",
            800: "#04409F",
            900: "#012C6F",
          },
        },
        /* Legacy aliases remapped cleanly to UX4G tokens for incremental safety */
        gov: {
          navy: "#4A2BC2",
          blue: "#3D239F",
          sky: "#301C7D",
          footer: "#1A0E3D",
          surface: "#FAFAFA",
          border: "#E5E5E5",
        },
        tricolor: {
          saffron: "#FF7700",
          green: "#008800",
          chakra: "#4A2BC2",
          cream: "#FFF7E6",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
