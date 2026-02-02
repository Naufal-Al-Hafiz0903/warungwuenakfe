import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FBBF24", // Adjusting to a gold/yellow color based on image
        dark: "#1F1F1F", // Dark background
        card: "#2D2D2D",
      },
    },
  },
  plugins: [],
} satisfies Config;
