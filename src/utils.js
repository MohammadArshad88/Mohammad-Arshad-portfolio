// All images live in the repo-root assets/ folder. import.meta.glob
// bundles them at build time and returns URLs that already include
// Vite's base path, so images work on Netlify (site root) and on
// GitHub Pages (/Mohammad-Arshad-portfolio/) alike.
const images = import.meta.glob("../assets/**/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  query: "?url",
  import: "default",
});

export const getImageUrl = (path) => {
  return images[`../assets/${path}`];
};
