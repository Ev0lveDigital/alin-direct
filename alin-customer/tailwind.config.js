/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
    presets: [require("nativewind/preset")],
    theme: {
        extend: {
            colors: {
                primary: "#F9A825",
                "background-dark": "#0F1117",
                "card-dark": "#1A1D24",
            },
            fontFamily: {
                sans: ["Montserrat"],
            },
        },
    },
    plugins: [],
}
