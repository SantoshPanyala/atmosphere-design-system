// tailwind.config.js
import theme from './theme.js';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        // This 'extend' block is the key change.
        // We are now ADDING our tokens to Tailwind's theme, not replacing it.
        extend: {
            colors: theme.colors,
            fontSize: theme.fontSize,
            fontFamily: {
                sans: ['Roboto', 'sans-serif'], // Roboto is our primary sans-serif font
                heading: ['Lexend', 'sans-serif'], // Lexend is for headings/labels
            },
            borderRadius: theme.borderRadius,
            boxShadow: theme.boxShadow,
        }
    },
    plugins: [],
}