// vite.config.ts

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";

// === NEW CODE START ===
// Import the 'path' module from Node.js
import path from "path";
// === NEW CODE END ===

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr({
      svgrOptions: {
        icon: true,
        // This will transform your SVG to a React component
        exportType: "named",
        namedExport: "ReactComponent",
      },
    }),
  ],
  // === NEW CODE START ===
  // Add the 'resolve' configuration to tell Vite about the '@' alias
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // === NEW CODE END ===
});
