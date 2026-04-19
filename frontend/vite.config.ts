import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          // Core framework
          react: ["react", "react-dom"],

          // UI framework (MUI + emotion)
          mui: [
            "@mui/material",
            "@mui/icons-material",
            "@mui/x-data-grid",
            "@mui/x-date-pickers",
            "@emotion/react",
            "@emotion/styled",
          ],

          // Charts & visualization
          charts: ["chart.js", "react-chartjs-2", "recharts"],

          // Maps
          maps: ["leaflet", "react-leaflet"],

          // QR + scanning
          qr: ["qrcode", "react-qr-code", "@yudiel/react-qr-scanner"],

          // Media
          media: ["react-youtube"],

          // Utils & core libs
          vendor: ["axios", "dayjs", "lucide-react"],

          // Routing
          router: ["react-router-dom"],
        },
      },
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg", "robots.txt", "apple-touch-icon.png"],
      devOptions: {
        enabled: true, // 👈 Add this to enable PWA in development
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg}"],
        navigateFallback: "index.html",
        maximumFileSizeToCacheInBytes: 1024 * 1024 * 5,
      },
      manifest: {
        name: "NordSafe EHS",
        short_name: "NordSafe EHS",
        theme_color: "#172E4E",
        background_color: "#fff",
        display: "fullscreen",
        orientation: "portrait",
        start_url: "/",
        icons: [
          {
            src: "/logo 192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/logo 512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
    }),
  ],
});
