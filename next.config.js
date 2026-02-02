/** @type {import('next').NextConfig} */
const nextConfig = {
    // Cloudflare Pages compatibility
    output: 'export',

    // Image optimization - use unoptimized for Cloudflare Pages
    images: {
        unoptimized: true,
    },

    // Disable server-side features not supported by Cloudflare Pages
    trailingSlash: true,

    // Webpack configuration for Three.js and other libraries
    webpack: (config, { isServer }) => {
        // Handle Three.js and WebGL libraries
        config.module.rules.push({
            test: /\.(glsl|vs|fs|vert|frag)$/,
            exclude: /node_modules/,
            use: ['raw-loader', 'glslify-loader'],
        });

        // Handle audio/video files if needed
        config.module.rules.push({
            test: /\.(mp3|wav|ogg|mp4|webm)$/,
            type: 'asset/resource',
        });

        return config;
    },

    // Optimize for production
    swcMinify: true,

    // React strict mode
    reactStrictMode: true,

    // Experimental features for better performance
    experimental: {
        optimizeCss: true,
    },

    // Environment variables that should be available on the client
    env: {
        SITE_URL: 'https://auravixa.com',
    },
};

module.exports = nextConfig;
