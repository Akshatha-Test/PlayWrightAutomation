import { test, expect } from "@playwright/test";
import { describe } from "node:test";

describe("My sample tests", async () => {
  test("First Test", async ({ page }) => {
    await page.goto("https://example.com");
    await expect(page).toHaveTitle("Example");
  });

  test("Able to login", async ({ page }) => {
    await page.goto("https://example.com");
    await page.fill("#username", "sakshatha19@gmail.com");
    await page.fill("#password", "Supernova@19");
    await page.click('button[type="submit"]');
    await page.waitForLoadState("networkidle");
    await page.locator(".card-body b").first().waitFor(); //If networkIdle doesnt work
  });

  test("third test wait for elements", async ({ page }) => {
    await page.goto("");
    await page.waitForSelector(".login-form");
    await expect(page.locator(".login-form")).toBeVisible();
  });

  test("Button Click test", async ({ page }) => {
    await page.goto("https://example.com");
    const button = page.locator("button#submit");
    await button.click();
    await expect(page.locator("#success-message")).toBeVisible();
  });

  /*test("catch error test", async ({ page }) => {
    await page.goto("https://example.com");
    try {
      await page.click("button#non-existent");
    } catch (error) {
      console.error("Error caught:", error);
    }
  });*/

  class akshathaClass {
    constructor(page) {
      this.page = page;
      this.username = page.locator("#username");
      this.password = page.locator("#password");
      this.loginButton = page.locator('button[type="submit"]');
    }
  }

  async function login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginButton.click();
  }

  test("login", async ({ page }) => {
    const loginPage = new akshathaClass(page);
    await page.goto("https://example.com");
    await loginPage.login("sakshatha19@gmail.com", "Supernova@19");
  });
});
