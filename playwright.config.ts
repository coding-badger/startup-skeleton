import { defineConfig, devices } from "@playwright/test";

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "http://127.0.0.1:54321";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
  },
  webServer: {
    command: "npm run dev",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_APP_URL: appUrl,
      NEXT_PUBLIC_SUPABASE_URL: supabaseUrl,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:
        process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_test",
      SUPABASE_SECRET_KEY: process.env.SUPABASE_SECRET_KEY ?? "sb_secret_test",
      POLAR_ACCESS_TOKEN: process.env.POLAR_ACCESS_TOKEN ?? "polar_test",
      POLAR_WEBHOOK_SECRET: process.env.POLAR_WEBHOOK_SECRET ?? "whsec_test",
      POLAR_SERVER: process.env.POLAR_SERVER ?? "sandbox",
      POLAR_DEFAULT_PRODUCT_ID: process.env.POLAR_DEFAULT_PRODUCT_ID ?? "product_test",
    },
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
