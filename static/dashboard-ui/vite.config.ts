import { fileURLToPath } from "node:url";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";

const here = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  base: "./",
  publicDir: false,
  build: { outDir: "build", emptyOutDir: true },
  resolve: {
    dedupe: ["react", "react-dom"],
    alias: [
      { find: "react", replacement: resolve(here, "node_modules/react") },
      {
        find: "react-dom",
        replacement: resolve(here, "node_modules/react-dom"),
      },
    ],
  },
  plugins: [
    {
      name: "panel-icon",
      writeBundle({ dir }) {
        if (dir && dir.endsWith("/panel-ui/build")) {
          copyFileSync(
            resolve(here, "../panel-ui/public/icon.svg"),
            resolve(dir, "icon.svg"),
          );
        }
      },
    },
  ],
});
