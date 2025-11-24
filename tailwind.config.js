const colors = require("tailwindcss/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
    colors: {
      primaryOrange: "#f2541b",
      primaryDark: "#023059",
      secondary: "#FFA000",
      footerBottombg: "#03081F",
      whiteYellwed: "#ededbe",
      white: "#fff",
      black: "#232220",
      grayLight: "#F5F5F5",
      pageBg: "#9ae7f3",
      grayDark: "#5E5B56",
      ...colors,
    },
    screens: {
      smallest: "375px",

      xxs: "391px",
      xs: "457px",
      gultra: "412px",
      redmi: "390px",
      gs: "360px",
      tablet: "669px",
      laptop: "913px",
      landScapeLaptop: "1000px",
      desktop: "1280px",
      aboveDesktop: "1320px",
      largeMonitor: "1500px",
      xxii: "1600px",
      seventeenii: "1750px",
      largestMonitor: "1900px",
      abovtwosounaids: "2100px",
      wildScreen: "2300px",
    },
  },
  plugins: [],
};
