import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/config.ts"],
  format: ["esm"],
  dts: true,
  outDir: "dist",
  clean: true,
  sourcemap: true,
});
