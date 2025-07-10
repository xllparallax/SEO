import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), TanStackRouterVite(), tailwindcss()],
  server: {
    // host: '0.0.0.0', //TODO: descomentar para que funcione en google cloud run
    port: 5173,
    // allowedHosts: ['nebula-client-restaurants-843813356799.us-central1.run.app'] //TODO: Remplaza por la url del front para que google cloud run lo permita
  },
});
