import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Hauptfarbe Weinrot
        brand: '#800020', // klassisches Weinrot

        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))'
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))'
        },
        primary: {
          DEFAULT: '#800020',       // Weinrot
          foreground: '#ffffff'     // Weißer Text auf Weinrot
        },
        secondary: {
          DEFAULT: '#A0525C',       // helleres Weinrot
          foreground: '#ffffff'
        },
        muted: {
          DEFAULT: '#D3B6B6',       // sehr heller Rot-Ton für Hintergründe
          foreground: '#4A2F2F'     // dunkler Text
        },
        accent: {
          DEFAULT: '#B22222',       // Feuerrot/kräftiges Weinrot für Akzente
          foreground: '#ffffff'
        },
        destructive: {
          DEFAULT: '#8B0000',       // dunkles Rot für Warnungen
          foreground: '#ffffff'
        },
        border: '#A0525C',
        input: '#A0525C',
        ring: '#800020',
        chart: {
          '1': '#800020',
          '2': '#A0525C',
          '3': '#B22222',
          '4': '#D3B6B6',
          '5': '#4A2F2F'
        }
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      }
    }
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
