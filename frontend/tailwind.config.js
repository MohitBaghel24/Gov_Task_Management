/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "brand-primary-dark": "#1B263B",
        "brand-forest-green": "#1F4D3A",
        "brand-gold-accent": "#C8A96B",
        "bg-neutral-light": "#F5F7FA",
        "bg-warm-canvas": "#F8F6F2",
        "status-danger": "#D9383A",
        "status-amber": "#E68A00",
      },
    },
  },
  plugins: [],
};