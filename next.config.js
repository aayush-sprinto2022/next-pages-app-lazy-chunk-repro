/** @type {import('next').NextConfig} */
module.exports = {
  experimental: {
    // Compile `import()` targets only when they are first requested in dev.
    // Set LAZY=0 to turn it off for the control run.
    turbopackLazyDynamicImports: process.env.LAZY !== '0',
  },
}
