import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: "127.0.0.1",
    port: 5173,
    watch: {
      // Bundled photographs never change during development. Watching them on
      // Windows crashes the dev server with EBUSY when a file is being written
      // or scanned by antivirus software.
      ignored: ["**/public/images/**"]
    }
  }
});
