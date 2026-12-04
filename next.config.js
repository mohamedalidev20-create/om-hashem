/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // ضيف هنا أي دومين صور خارجي لو هتستخدمه بعدين
      // مثال:
      // {
      //   protocol: "https",
      //   hostname: "images.example.com",
      // },
    ],
  },
};

module.exports = nextConfig;
