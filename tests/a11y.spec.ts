import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { siteRoutes } from "@/lib/routes";

// Derived, so a new project is audited the day it ships. This list used to
// be hand-written and had already lost /projects/huey-autonomous-combat-robot.
// Notable members: super-gold-hunters and blaze-and-heat are the routes with
// a <video>; the two /lab routes are the ones with the palette exemption.
const pages = [...siteRoutes(), "/definitely-not-a-page" /* 404 boundary */];

const themes = ["light", "dark"] as const;

for (const theme of themes) {
  for (const path of pages) {
    test(`axe (WCAG 2.1 AA): ${path} [${theme}]`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto(path);
      // let entrance animations settle — axe measures blended mid-fade
      // colors otherwise. Scroll-driven ones only finish when the reader
      // scrolls to their end, so drop them: a reader meets each one at its
      // end state, fully opaque, and that is what gets audited.
      await page.evaluate(() => {
        const animations = document.getAnimations();
        for (const a of animations) {
          if (!(a.timeline instanceof DocumentTimeline)) a.cancel();
        }
        return Promise.all(
          animations
            .filter((a) => a.timeline instanceof DocumentTimeline)
            .map((a) => a.finished),
        );
      });
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          nodes: v.nodes.map((n) => n.html).slice(0, 3),
        })),
      ).toEqual([]);
    });
  }
}

test("axe: projects page with open mobile menu", async ({ page }) => {
  await page.goto("/projects");
  const menuButton = page.getByRole("button", { name: "Menu" });
  test.skip(!(await menuButton.isVisible()), "desktop viewport");
  await menuButton.click();
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});

test("reduced motion: animated content is immediately visible", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const tagline = page.getByText(/I work where software meets hardware/);
  await expect(tagline).toBeVisible();
  const opacity = await tagline.evaluate((el) => getComputedStyle(el).opacity);
  expect(opacity).toBe("1");
});

test("mobile menu closes on Escape and returns focus", async ({ page }) => {
  await page.goto("/");
  const menuButton = page.getByRole("button", { name: "Menu" });
  test.skip(!(await menuButton.isVisible()), "desktop viewport");
  await menuButton.click();
  await expect(menuButton).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(menuButton).toHaveAttribute("aria-expanded", "false");
  await expect(menuButton).toBeFocused();
});
