// postcss.config.cjs (root)
module.exports = {
  plugins: {
    // keep only what the APP needs; libs shouldn't rely on this
    tailwindcss: {},
    autoprefixer: {},
  },
};