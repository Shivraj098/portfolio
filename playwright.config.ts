import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL: "http://localhost:3200" },
  webServer: { command: "npm run start -- -p 3200", url: "http://localhost:3200" },
});
