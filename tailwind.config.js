/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
            },
            colors: {
                'netflix-red': '#e50914',
                'netflix-dark': '#141414',
                'netflix-gray': '#6d6d6e',
            }
        },
    },
    plugins: [],
}
