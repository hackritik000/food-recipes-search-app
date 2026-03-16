/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    colors: {
      "primary-80": "#71B1A1",
      "primary-60": "#8FD3C4",
      "primary-40": "#B2E3D9",
      "primary-100": "#129575",
      "secondary-20": "#FFE1B3",
      "neutral-gray-4": "#d9d9d9",
      "neutral-gray-3": "#A9A9A9",
      black: "#000",
      white: "#FFF",
    },
    extend: {},
  },
  plugins: [],
};
