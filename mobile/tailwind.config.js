/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require('nativewind/preset')],
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#e0a82e", // bumblebee primary
        secondary: "#f9d72f",
        accent: "#fde68a",
        neutral: "#1f2937",
        base: {
          100: "#ffffff",
          200: "#f3f4f6",
        },
      },
    },
  },
  plugins: [],
};

