/** @type {import('next').NextConfig} */
const nextConfig = {
    compiler: {
        removeConsole: false,
      },
    images: {
      remotePatterns: [
        {
          protocol: "https",
          hostname: "res.cloudinary.com",
          pathname: "/**",
        },
         {
          protocol: "https",
          hostname: "images.pexels.com",
          pathname: "/**",
        },
      ],
    },
    experimental: {
      serverActions: {
        bodySizeLimit: '60mb',
      }
    }
  };
  
  export default nextConfig;