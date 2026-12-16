/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false, // hides the round N button while developing
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
