import { defineConfig } from "vite-plus";

export default defineConfig({
  test: {
    environment: "jsdom",
    // Share each worker between files, so it loads the components once and not once for each file.
    // The page is shared too, so tests/setup.ts cleans it after each file.
    isolate: false,
    setupFiles: ["tests/setup.ts"],
  },
});
