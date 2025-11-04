/** @type {import('next').NextConfig} */
const nextConfig = {
    // For GitHub Pages deployment, we need to set the basePath
    // This will be automatically set by the GitHub Actions workflow
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
    
    // For GitHub Pages, we need to output to the 'out' directory
    output: 'export',
    
    images: {
        domains: ['localhost'],
        formats: ['image/webp', 'image/avif'],
        // For static export, we need to unoptimize images
        unoptimized: true,
    },
};

export default nextConfig;