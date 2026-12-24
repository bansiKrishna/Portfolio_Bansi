import { test, expect } from "@playwright/test";

test.describe("Portfolio smoke checks", () => {
  test("renders hero and key navigation sections without LeetCode", async ({ page }) => {
    await page.goto("/");

    await expect(
      page.getByRole("heading", { name: /Building Intelligent Solutions Through Code/i })
    ).toBeVisible();

    for (const label of ["Home", "About", "Skills", "Experience", "Projects", "Education", "Contact"]) {
      await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: label })).toBeAttached();
    }

    // Confirm zero LeetCode references exist in rendered page content
    const bodyText = await page.locator("body").innerText();
    expect(bodyText.toLowerCase()).not.toContain("leetcode");
  });

  test("toggles light/dark theme", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    const wasDark = await html.evaluate((el) => el.classList.contains("dark"));
    await page.getByRole("button", { name: /Switch to (light|dark) theme/i }).click();
    const isNowDark = await html.evaluate((el) => el.classList.contains("dark"));
    expect(isNowDark).toBe(!wasDark);
  });

  test("opens Bansi AI assistant and streams a grounded reply", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open Bansi AI portfolio assistant" }).click();
    await expect(page.getByRole("dialog", { name: /Bansi AI/i })).toBeVisible();
    await page.getByRole("button", { name: "Explain the PMEC Service Portal." }).click();
    await expect(page.getByRole("dialog")).toContainText(/ORTPSA/i);
  });

  test("validates contact form inputs", async ({ page }) => {
    await page.goto("/#contact");
    await page.getByRole("button", { name: "Send Message" }).click();
    await expect(page.getByText(/Please enter your name/i)).toBeVisible();
    await expect(page.getByText(/Please enter a valid email address/i)).toBeVisible();
  });

  test("resume route renders printable CV", async ({ page }) => {
    await page.goto("/resume");
    await expect(
      page.getByRole("heading", { name: /S\. Bansi Krishna Achary/i })
    ).toBeVisible();
    await expect(
      page.getByRole("button", { name: /Print \/ Save as PDF/i })
    ).toBeVisible();
  });
});
