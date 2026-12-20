const path = require("path");
const themeDir = path.resolve(__dirname, "../../");

module.exports = {
  content: [
    // Site templates and content (relative to Hugo's project working directory)
    "./layouts/**/*.html",
    "./content/**/*.html",
    "./content/**/*.md",
    // Themes installed inside the site
    "./themes/**/layouts/**/*.html",
    // This theme's own layouts, regardless of the working directory
    path.join(themeDir, "layouts/**/*.html")
  ],
  theme: {
    extend: {},
  },
  plugins: [
      require("@tailwindcss/typography")
  ],
}
