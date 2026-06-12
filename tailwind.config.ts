import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        magenta: "#A02192",
        royalBlue: "#1B1CC6",
        teal: "#239482",
        dark: "#080812",
        silver: "#C8C8DC",
      },
      backgroundImage: {
        brand: "linear-gradient(to right, #A02192, #1B1CC6, #239482)",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "Inter", "sans-serif"],
      },
      borderRadius: {
        card: "16px",
      },
      backdropBlur: {
        card: "20px",
      },
    },
  },
  plugins: [],
};
export default config;
