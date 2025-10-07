/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f0f9ff",
          500: "#3b82f6",
          600: "#2563eb",
          700: "#1d4ed8",
        },
        // Colores personalizados para el Layout
        "gray-light": "#f8fafc",
        "gray-dark": "#374151",
        "gray-medium": "#6b7280",
        surface: "#ffffff",
        "secondary-dark": "#1f2937",
        // Tu paleta de colores personalizada
        brand: {
          purple: "oklch(58.5% 0.233 277.117)",
          blue: "oklch(71.4% 0.203 305.504)",
          green: "oklch(87.9% 0.169 91.605)",
        },
      },
    },
  },
  plugins: [],
};
