import os from "node:os";
const interfaces = os.networkInterfaces;
os.networkInterfaces = () => {
  try {
    return interfaces();
  } catch {
    return {};
  }
};
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  build: {
    outDir: "dist/client",
  },
  optimizeDeps: {
    include: ["react", "react-dom/client"],
  },
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:4174",
        configure(proxy) {
          proxy.on("proxyReq", (outgoing, request) => {
            // Local browser bridges can forward the original origin with a different Host.
            const port = request.socket.localPort;
            const localHosts = ["localhost", "127.0.0.1", "[::1]", "terminal.local"];
            const origins = localHosts.map((host) => `http://${host}:${port}`);
            const origin = request.headers.origin;
            if (origins.includes(origin)) {
              outgoing.setHeader("Host", new URL(origin).host);
            }
          });
        },
      },
      "/media": "http://127.0.0.1:4174",
    },
    host: "0.0.0.0",
    allowedHosts: ["terminal.local"],
    warmup: {
      clientFiles: ["./src/main.jsx"],
    },
  },
  plugins: [react()],
});
