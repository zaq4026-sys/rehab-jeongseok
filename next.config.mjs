// Overlay the approved marketing pages only. All other Next.js routes stay untouched.
const marketingRoutes = {
  "/": "/center-site/pages/home/index.html",
  "/about": "/center-site/pages/about/index.html",
  "/approach": "/center-site/pages/approach/index.html",
  "/approach/assessment": "/center-site/pages/approach/assessment/index.html",
  "/approach/recovery": "/center-site/pages/approach/recovery/index.html",
  "/approach/performance": "/center-site/pages/approach/performance/index.html",
  "/programs": "/center-site/pages/programs/index.html",
  "/programs/lower-back": "/center-site/pages/programs/lower-back/index.html",
  "/programs/neck-shoulder": "/center-site/pages/programs/neck-shoulder/index.html",
  "/programs/knee": "/center-site/pages/programs/knee/index.html",
  "/programs/post-surgery": "/center-site/pages/programs/post-surgery/index.html",
  "/programs/parkinsons": "/center-site/pages/programs/parkinsons/index.html",
  "/programs/athlete": "/center-site/pages/programs/athlete/index.html",
  "/contact": "/center-site/pages/contact/index.html",
  "/studio": "/center-site/pages/studio/index.html",
  "/stories": "/center-site/pages/stories/index.html"
};
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return { beforeFiles: Object.entries(marketingRoutes).map(([source,destination]) => ({source,destination})), afterFiles: [], fallback: [] };
  },
};
export default nextConfig;
