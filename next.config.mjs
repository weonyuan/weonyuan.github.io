/** @type {import('next').NextConfig} */
export default {
  output: 'export',
  // /projects is both a page and a folder of case studies; write it as projects/index.html so static hosts serve both
  trailingSlash: true,
  images: { unoptimized: true }, // required for next/image on static export
};