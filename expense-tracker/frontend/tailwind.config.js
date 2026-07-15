/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6366F1",
        income: "#10B981",
        expense: "#EF4444",
        bgLight: "#F8FAFC",
      },
      borderRadius: {
        card: "18px",
      },
      boxShadow: {
        soft: "0 4px 24px rgba(15, 23, 42, 0.06)",
        softDark: "0 4px 24px rgba(0, 0, 0, 0.35)",
      },
      backdropBlur: {
        glass: "12px",
      },
    },
  },
  plugins: [],
};
