import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "vindhyabhavan-blog.azurewebsites.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "vindhyabhavan.ae",
        pathname: "/blog/wp-content/**",
      },
    ],
  },
};

export default nextConfig;
