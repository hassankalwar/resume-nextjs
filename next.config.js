


/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',      // Required for static export
  images: {
    unoptimized: true,   // Important for Firebase Hosting
  }
};

module.exports = nextConfig;
