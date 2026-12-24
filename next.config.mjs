export default {
  ...(process.env.NODE_ENV === "development" ? { distDir: ".next-dev" } : { output: "export" }),
  trailingSlash: true,
  images: { unoptimized: true },
};
