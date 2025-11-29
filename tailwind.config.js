/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // Habilitamos modo oscuro
  theme: {
    extend: {
      // 👇 Aquí agregamos los colores de tu diseño original
      colors: {
        "primary": "#135bec",
        "background-light": "#f6f6f8",
        "background-dark": "#101622",
      },
      fontFamily: {
        "display": ["Inter", "sans-serif"]
      },
    },
  },
  plugins: [], // Si usas forms, deberías instalar: npm install -D @tailwindcss/forms
}