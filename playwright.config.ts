import { existsSync, readdirSync } from "fs";
import { homedir } from "os";
import path from "path";
import { chromium, defineConfig, devices } from "@playwright/test";

function resolveChromiumExecutable(): string | undefined {
  const defaultPath = chromium.executablePath();
  if (existsSync(defaultPath)) return undefined;

  const cacheRoot = path.join(homedir(), "Library", "Caches", "ms-playwright");
  if (!existsSync(cacheRoot)) return undefined;

  const shellDirs = readdirSync(cacheRoot)
    .filter((d) => d.startsWith("chromium_headless_shell-"))
    .sort()
    .reverse();

  for (const dir of shellDirs) {
    const candidate = path.join(
      cacheRoot,
      dir,
      "chrome-headless-shell-mac-arm64",
      "chrome-headless-shell"
    );
    if (existsSync(candidate)) return candidate;
  }

  return undefined;
}

const executablePath = resolveChromiumExecutable();

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4179",
    trace: "on-first-retry",
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
  webServer: {
    command: "npx vite preview --host 127.0.0.1 --port 4179 --strictPort",
    url: "http://127.0.0.1:4179",
    reuseExistingServer: false,
    timeout: 60000,
  },
});
