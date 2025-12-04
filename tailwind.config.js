/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary-red': '#FF4438',
        'off-white': '#FAFAFA',
        'card-gray': '#F5F5F5',
        'text-gray': '#666666',
      },
      fontFamily: {
        'sora': ['Sora', 'sans-serif'],
        'edu': ['Edu SA Beginner', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
