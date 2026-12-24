import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: {
    baseURL: "http://127.0.0.1:8397",
    locale: "cs-CZ",
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "python3 -m http.server 8397 --bind 127.0.0.1",
    url: "http://127.0.0.1:8397",
  },
});
