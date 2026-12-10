import { defineConfig } from "tsup";

/** One entry per public subpath (package.json "exports"): ESM + .d.ts, shared code in common chunks. */
export default defineConfig({
  entry: {
    "constants/index": "src/constants/index.ts",
    "hooks/index": "src/hooks/index.ts",
    "utils/index": "src/utils/index.ts",
    "types/index": "src/types/index.ts",
    "tabs/index": "src/tabs/index.ts",
  },
  format: ["esm"],
  dts: true,
  splitting: true,
  treeshake: true,
  clean: true,
  target: "es2022",
  external: ["react"],
});
