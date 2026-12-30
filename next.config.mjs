/** Static export so it can be hosted anywhere, including GitHub Pages (set BASE_PATH=/DLMLABS there). */
const basePath = process.env.BASE_PATH || "";
export default {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE: basePath },
};
