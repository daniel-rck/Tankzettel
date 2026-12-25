import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

// Tests run through the app's own Vite config, so its plugins, aliases and
// virtual modules resolve exactly as they do in the build.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      setupFiles: ["./src/test/setup.ts"],
      // worker/ is app-specific: the Worker has its own routing test.
      include: ["src/**/*.test.{ts,tsx}", "worker/**/*.test.ts"],
      restoreMocks: true,
    },
  }),
);
