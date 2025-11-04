/** @type {import('next').NextConfig} */
const nextConfig = {
    // If you're deploying to a subdirectory, uncomment and adjust the basePath
    // basePath: '/your-repo-name',
    
    // If you're deploying to GitHub Pages, you might need to uncomment this
    // assetPrefix: './',
    
    images: {
        domains: ['localhost'],
        formats: ['image/webp', 'image/avif'],
    },
};

export default nextConfig;