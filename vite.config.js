import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Deployed as a GitHub user site, so the app is served from the domain root.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: {
    outDir: "dist",
    assetsDir: "assets",
    // Anything under 2kb rides along inside the bundle instead of costing a request.
    assetsInlineLimit: 2048,
    // One page, one stylesheet. Keeps the first paint free of style flashes.
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      output: {
        // React changes far less often than the portfolio does, so it gets its
        // own chunk and stays in the visitor's cache across deploys.
        codeSplitting: {
          groups: [{ name: "react", test: /[\\/]node_modules[\\/]/ }],
        },
      },
    },
  },
  // On Windows "localhost" can bind to IPv6 only, and the browser then gets some module requests
  // refused and shows a blank page. Pinning IPv4 keeps every request on one address.
  server: {
    host: "127.0.0.1",
    port: 5173,
    open: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
