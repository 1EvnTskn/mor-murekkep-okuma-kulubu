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
        canvas: "#FAFAFA",
        ink: {
          DEFAULT: "#1D1D1F",
          50: "#F5F5F7",
          100: "#E8E8ED",
          200: "#D2D2D7",
          300: "#AEAEB2",
          400: "#86868B",
          500: "#6E6E73",
          600: "#48484A",
          700: "#3A3A3C",
          800: "#2C2C2E",
          900: "#1D1D1F",
        },
        krem: "#FDFBF7",
        mor: {
          DEFAULT: "#6A35C9",
          50: "#F5F0FC",
          100: "#EBE0F9",
          200: "#D4C1EC",
          300: "#B89AE0",
          400: "#9B6FD4",
          500: "#6A35C9",
          600: "#5A2BA8",
          700: "#4A2287",
          800: "#3A1A66",
          900: "#2A1245",
        },
        lila: "#D4C1EC",
        murekkep: {
          light: "#E8DDF5",
          stain: "#6A35C9",
          fade: "rgba(106, 53, 201, 0.1)",
        },
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-source-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "ink-blob":
          "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(106,53,201,0.18) 0%, transparent 70%)",
        "ink-splash":
          "radial-gradient(circle at 30% 40%, rgba(212,193,236,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(106,53,201,0.15) 0%, transparent 45%)",
      },
      clipPath: {
        ink: "polygon(2% 0%, 98% 3%, 100% 97%, 0% 100%)",
        "ink-soft":
          "polygon(0% 5%, 95% 0%, 100% 92%, 8% 100%, 0% 85%)",
      },
    },
  },
  plugins: [],
};

export default config;
