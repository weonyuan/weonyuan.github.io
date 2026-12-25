// GitHub Pages can only serve files, so its workflow sets STATIC_EXPORT to build
// the site as plain HTML. Every other host runs the full Next.js server.
const staticExport = process.env.STATIC_EXPORT === "true";

/** @type {import('next').NextConfig} */
const nextConfig = staticExport
  ? {
      output: "export",
      // Write /blog as blog/index.html, since the blog folder also holds the posts.
      trailingSlash: true,
      images: { unoptimized: true },
    }
  : {};

export default nextConfig;
