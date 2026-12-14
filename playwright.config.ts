import { defineConfig } from '@playwright/test';

// Runs against the production build (npm run build && astro preview).
// Uses installed Microsoft Edge by default; set PW_CHANNEL=chrome or leave empty for bundled Chromium.
const channel = process.env.PW_CHANNEL ?? 'msedge';
export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4322', channel: channel || undefined },
  webServer: {
    command: 'npx astro preview --port 4322',
    url: 'http://localhost:4322',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
