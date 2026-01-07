import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import compression from "vite-plugin-compression";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  mode: "production",
  build: {
    minify: "esbuild",
    sourcemap: false,
    rollupOptions: { treeshake: true },
    chunkSizeWarningLimit: 500000,
  },

  preview: {
    port: 5173,
    allowedHosts: [
      "qa-frontend-service-888264926698.asia-south1.run.app"],
  },
  optimizeDeps: {
    include: ["react", "react-dom"], // Pre-bundle dependencies
    esbuildOptions: {
      treeShaking: true, // Remove unused imports
      minify: true, // Ensure minification
    },
  },
  plugins: [
    react(),
    tailwindcss(),
    compression({ algorithm: "brotliCompress", threshold: 10240 }),
    // removeConsole(),
  ],
  esbuild: {
    drop: ["console", "debugger"], // Remove console logs and debugger in production
    legalComments: "none",
  },
  define: {
    "process.env": {},
  },
  server: {
    hmr: {
      overlay: true, // Show HMR errors in an overlay
    },
  },
  base: "/araproject",
});
