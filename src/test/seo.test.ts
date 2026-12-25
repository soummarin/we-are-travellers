import { describe, it, expect } from "vitest";
import { existsSync, readFileSync, readdirSync } from "fs";
import path from "path";

const rootDir = path.resolve(__dirname, "../..");
const pagesDir = path.resolve(__dirname, "../pages");
const indexHtml = path.resolve(rootDir, "index.html");

describe("page metadata and independent branding", () => {
  it("every page renders the SEO component so it gets its own title", () => {
    const pages = readdirSync(pagesDir).filter((f) => f.endsWith(".tsx"));
    const missing = pages.filter(
      (f) => !readFileSync(path.join(pagesDir, f), "utf8").includes("components/SEO")
    );
    expect(missing).toEqual([]);
  });

  it("index.html keeps no page-specific meta that would shadow per-page values", () => {
    const html = readFileSync(indexHtml, "utf8");
    expect(html).not.toContain('name="description"');
    expect(html).not.toContain('property="og:description"');
    expect(html).not.toContain('property="og:title"');
    expect(html).not.toContain('name="twitter:description"');
  });

  it("contains zero Lovable branding or template leftovers across key project files", () => {
    const filesToCheck = [
      "index.html",
      "package.json",
      "README.md",
      "vite.config.ts",
      "playwright.config.ts",
      "playwright-fixture.ts",
    ];
    for (const rel of filesToCheck) {
      const content = readFileSync(path.join(rootDir, rel), "utf8").toLowerCase();
      expect(content).not.toContain("lovable");
      expect(content).not.toContain("remix of wanderlust");
    }
    expect(existsSync(path.join(rootDir, ".lovable"))).toBe(false);
    expect(existsSync(path.join(rootDir, "roadmap.md"))).toBe(false);
  });
});
