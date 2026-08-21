/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
  },
  transpilePackages: ["swiper"],
};

export default nextConfig;
