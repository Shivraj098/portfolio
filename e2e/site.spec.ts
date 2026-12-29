import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/about",
  "/resume",
  "/contact",
  "/notebook",
  "/notebook/websockets-or-sse",
  "/projects/authstack",
  "/engineering/resumable-conversation",
];

for (const theme of ["dark", "light"]) {
  for (const route of routes) {
    test(`${route} has no axe violations in ${theme}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.addInitScript((value) => localStorage.setItem("theme", value), theme);
      await page.goto(route);
      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target}`)).toEqual([]);
      const overflow = () => document.documentElement.scrollWidth - innerWidth;
      await page.setViewportSize({ width: 360, height: 800 });
      expect(await page.evaluate(overflow)).toBeLessThanOrEqual(0);
    });
  }
}

test("navigation and theme choice persist", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "About", exact: true }).first().click();
  await expect(page).toHaveURL(/about/);
  await page.getByRole("button", { name: "Light theme" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});

test("contact form reports a failed send", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.fulfill({ status: 502 }));
  await page.goto("/contact");
  await page.getByLabel("Name").fill("Test");
  await page.getByLabel("Email").fill("test@example.com");
  await page.getByLabel("Subject").fill("Hello");
  await page.getByLabel("Message").fill("A long enough message");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toContainText("not sent");
});
