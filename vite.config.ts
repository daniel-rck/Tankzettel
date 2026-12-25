import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      strategies: "injectManifest",
      srcDir: "src/sw",
      filename: "index.ts",
      injectRegister: "auto",
      injectManifest: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,webp,woff2,webmanifest}"],
      },
      // A new version waits for the user's go (UpdatePrompt); see src/sw/base.ts.
      registerType: "prompt",
      devOptions: { enabled: false, type: "module" },
      manifest: {
        name: "Tankzettel",
        short_name: "Tankzettel",
        lang: "de",
        description: "Tankbelege erfassen und auswerten — lokal, ohne Konto",
        // accent-600 of hue 110, as hex (table in web-base 04-layout-system.md)
        theme_color: "#696500",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "/icon-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
    }),
  ],
});
