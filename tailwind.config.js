/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#002147",
        cta: "#ff9f00",
        ink: "#222222",
        muted: "#555555",
        bg: "#f9f9f9",
        panel: "#f0f7ff",
      },
      boxShadow: {
        panel: "0 8px 30px rgba(0,0,0,.08)",
      },
    },
  },
  plugins: [],
};


