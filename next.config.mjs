/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return { beforeFiles: [{ source: '/', destination: '/sny-home.html' }], afterFiles: [], fallback: [] };
  }
};
export default nextConfig;
