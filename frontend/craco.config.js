// craco.config.js — only job: make the "@/..." import alias work with CRA.
const path = require("path");

module.exports = {
  webpack: {
    alias: { "@": path.resolve(__dirname, "src") },
  },
};
