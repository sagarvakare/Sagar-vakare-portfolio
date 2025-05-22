import withBundleAnalyzer from "@next/bundle-analyzer";
import { withSentryConfig } from "@sentry/nextjs";
import nextPwa from "next-pwa";

const bundleAnalyzer = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

const withPWA = nextPwa({
  dest: "public",
  register: true,
  skipWaiting: true,
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  webpack: (config) => {
    config.resolve.fallback = { fs: false };
    return config;
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "Sagar Vakare-portfolio.netlify.app",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "api.microlink.io",
        pathname: "**",
      },
    ],
  },
  productionBrowserSourceMaps: false,
  compress: true,
  devIndicators: { buildActivity: true, appIsrStatus: true },
  compiler: {
    reactRemoveProperties: true,
    removeConsole: true,
  },
  bundlePagesRouterDependencies: true,
  experimental: {
    optimizePackageImports: [
      "@next/bundle-analyzer",
      "@radix-ui/react-hover-card",
      "@radix-ui/react-icons",
      "@react-three/drei",
      "@react-three/fiber",
      "@sentry/nextjs",
      "@tabler/icons-react",
      "@types/three",
      "@vercel/analytics",
      "clsx",
      "framer-motion",
      "mini-svg-data-uri",
      "motion",
      "next",
      "next-themes",
      "nextjs-toploader",
      "qss",
      "react",
      "react-dom",
      "react-lottie",
      "sharp",
      "sonner",
      "tailwind-merge",
      "tailwindcss-animate",
      "three",
      "three-globe",
    ],
  },
};

export default withSentryConfig(bundleAnalyzer(withPWA(nextConfig)), {
  // For all available options, see:
  // https://github.com/getsentry/sentry-webpack-plugin#options

  org: "innova-solutions-15",
  project: "javascript-nextjs",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  // Hides source maps from generated client bundles
  hideSourceMaps: true,

  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,

  // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
  // See the following for more information:
  // https://docs.sentry.io/product/crons/
  // https://vercel.com/docs/cron-jobs
  automaticVercelMonitors: true,
});
