const { test, expect } = require("@playwright/test");

test("Security test request intercept", async ({ page }) => {
  //login and reach order page
  await page.goto("https://rahulshettyacademy.com/client/");
  const userEmail = page.locator("#userEmail");
  const password = page.locator("#userPassword");
  const login = page.locator("#login");

  await userEmail.fill("sakshatha19@gmail.com");
  await password.fill("Supernova@19");
  await login.click();
  await page.waitForLoadState("networkidle");
  await page.locator(".card-body b").first().waitFor();
  await page.locator("button[routerlink*='myorders']").click();

  page.route(
    "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
    (route) =>
      route.continue({
        url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=69f07f76f86ba51a658e6912",
      }),
  );
  await page.getByRole("button", { name: "View" }).first().click();
  //await page.locator("button:has-text('View')").first().click();//other way to click the button with text
  await expect(page.locator(".blink_me")).toHaveText(
    "You are not authorize to view this order",
  );
});
