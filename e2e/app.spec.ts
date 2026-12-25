import { expect, test } from "@playwright/test";

const VIEWPORTS = [
  { name: "mobile-375", width: 375, height: 812 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "desktop-1440", width: 1440, height: 900 },
];

test.describe("We Are Travellers — End-to-End Verification", () => {
  test("homepage, seasonal calendar, search shortcut, keyboard navigation, and empty state work without console errors", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");

    await expect(page).toHaveTitle(/We Are Travellers/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("We Are Travellers");

    // Hero search connects directly to global search dialog
    const heroSearch = page.getByLabel(/search destinations, stories, routes, or guides/i);
    await heroSearch.fill("Kyoto");
    await expect(page.getByRole("link", { name: /kyoto temple guide/i }).first()).toBeVisible();
    await heroSearch.press("Enter");

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("option", { name: /kyoto temple guide/i })).toBeVisible();

    // Test empty results state inside dialog
    const cmdInput = dialog.getByPlaceholder(/search continents, countries/i);
    await cmdInput.fill("atlantis-unknown-place");
    await expect(dialog.getByText(/no matches for/i)).toBeVisible();

    // Close with Escape and reopen with Cmd/Ctrl + K
    await page.keyboard.press("Escape");
    await expect(dialog).not.toBeVisible();

    await page.keyboard.press("ControlOrMeta+k");
    await expect(dialog).toBeVisible();
    await cmdInput.fill("Southern Europe");
    await expect(dialog.getByRole("option", { name: /southern europe road trip/i })).toBeVisible();
    await cmdInput.press("Enter");
    await expect(page).toHaveURL(/\/routes\/southern-europe$/);
    await expect(page.getByText(/illustrative route estimate/i)).toBeVisible();

    // Seasonal calendar URL sync
    await page.goto("/");
    await page
      .getByRole("group", { name: /travel month selector/i })
      .getByRole("button", { name: "May" })
      .click();
    await expect(page).toHaveURL(/\?month=5$/);
    await expect(page.getByRole("heading", { name: /recommended in may/i })).toBeVisible();
    await page.getByRole("link", { name: "France" }).click();
    await expect(page).toHaveURL(/\/destinations\/europe\/france$/);

    expect(errors).toEqual([]);
  });

  test("destination hierarchy (Continent -> Country -> Article) and filters work", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/destinations");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/seven continents/i);

    await page.getByLabel(/filter countries or regions/i).fill("Japan");
    await expect(page.getByRole("link", { name: "Japan" })).toBeVisible();

    await page.goto("/destinations/asia");
    await expect(page.getByRole("heading", { level: 1, name: "Asia" })).toBeVisible();
    await page.getByRole("link", { name: /japan/i }).first().click();
    await expect(page).toHaveURL(/\/destinations\/asia\/japan$/);

    await page.getByRole("button", { name: /temples/i }).click();
    await expect(page.getByRole("link", { name: /kyoto temple guide/i }).first()).toBeVisible();

    await page.getByRole("link", { name: /kyoto temple guide/i }).first().click();
    await expect(page).toHaveURL(/\/article\/jp3$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/kyoto temple guide/i);
    await expect(page.getByRole("button", { name: /copy article link/i })).toBeVisible();
    await expect(page.getByRole("link", { name: /back to japan/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("shop, cart quantities, removal, and honest simulated checkout work", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/shop");

    await page.getByRole("button", { name: /add european adventures guide to cart/i }).click();
    await page.getByRole("button", { name: /add asia explorer's handbook to cart/i }).click();

    await page.getByRole("link", { name: /cart, 2 items/i }).click();
    await expect(page).toHaveURL(/\/cart$/);
    await expect(page.getByTestId("cart-total")).toHaveText("€55.00");

    await page.getByRole("button", { name: /increase quantity for european adventures guide/i }).click();
    await expect(page.getByTestId("cart-total")).toHaveText("€82.50");

    await page.getByRole("button", { name: /remove asia explorer's handbook/i }).click();
    await expect(page.getByTestId("cart-total")).toHaveText("€55.00");

    await page.getByRole("button", { name: /complete demo order/i }).click();
    await expect(page.getByRole("status")).toContainText(/demo order simulation complete/i);
    await expect(page.getByRole("status")).toContainText(/no payment was processed/i);
  });

  test("dark/light theme toggle works and persists across navigation", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/");

    const html = page.locator("html");
    const initialIsDark = await html.evaluate((el) => el.classList.contains("dark"));
    const toggleBtn = page.getByRole("button", {
      name: initialIsDark ? /switch to light mode/i : /switch to dark mode/i,
    });
    await toggleBtn.click();

    const toggledIsDark = await html.evaluate((el) => el.classList.contains("dark"));
    expect(toggledIsDark).toBe(!initialIsDark);

    await page.getByRole("link", { name: "About" }).first().click();
    await expect(page).toHaveURL(/\/about$/);
    expect(await html.evaluate((el) => el.classList.contains("dark"))).toBe(toggledIsDark);
  });

  test("mobile drawer menu works and all core pages have zero horizontal overflow across viewports", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");

    await page.getByRole("button", { name: /open navigation menu/i }).click();
    const drawer = page.getByRole("dialog", { name: /site navigation/i });
    await expect(drawer).toBeVisible();
    await drawer.getByRole("link", { name: "Contact" }).click();
    await expect(page).toHaveURL(/\/contact$/);
    await expect(drawer).not.toBeVisible();

    const routesToCheck = [
      "/",
      "/destinations",
      "/destinations/europe/france",
      "/article/jp3",
      "/routes",
      "/routes/southern-europe",
      "/shop",
      "/shop/p1",
      "/cart",
      "/about",
      "/contact",
    ];

    for (const vp of VIEWPORTS) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of routesToCheck) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth
        );
        expect(overflow, `Horizontal overflow on ${route} at ${vp.name}`).toBeLessThanOrEqual(0);
      }
    }
  });

  test("all internal links across core routes resolve without 404s", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    const seedRoutes = ["/", "/destinations", "/routes", "/shop", "/about", "/contact"];
    const discovered = new Set<string>(seedRoutes);

    for (const route of seedRoutes) {
      await page.goto(route);
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href^='/']"))
          .map((a) => a.getAttribute("href") || "")
          .filter(Boolean)
      );
      for (const href of hrefs) {
        const clean = href.split("?")[0].split("#")[0];
        if (clean) discovered.add(clean);
      }
    }

    for (const path of discovered) {
      await page.goto(path);
      await expect(
        page.getByText(/lost off the coast/i),
        `Broken internal link hit 404: ${path}`
      ).toHaveCount(0);
    }
  });
});
