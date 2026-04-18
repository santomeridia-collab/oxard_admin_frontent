/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",   // blue
        secondary: "#7c3aed", // purple
        accent: "#f59e0b",    // yellow
        dark: "#111827",
      },
    },
  },
  plugins: [],
};