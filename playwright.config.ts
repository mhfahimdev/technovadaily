import { defineConfig } from "@playwright/test";

export default defineConfig({
  projects: process.env.PLAYWRIGHT_CHROMIUM_PATH ? undefined : [
    {name:"chromium",use:{browserName:"chromium"}},
    {name:"firefox",use:{browserName:"firefox"}},
    {name:"webkit",use:{browserName:"webkit"}},
  ],
  testDir: "./tests/e2e",
  timeout: 60_000,
  use: {
    baseURL: "http://127.0.0.1:3100",
    launchOptions: process.env.PLAYWRIGHT_CHROMIUM_PATH
      ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH }
      : undefined,
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
