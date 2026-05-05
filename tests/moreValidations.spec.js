const { test, expect } = require("@playwright/test");

test("Popup Validations", async ({ page }) => {
  //await page.goto('http://google.com');
  //await page.goBack();
  //await page.goForward();
  const textBox = page.locator("#displayed-text");
  const hideButton = page.locator("#hide-textbox");

  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(textBox).toBeVisible();
  await hideButton.click();
  await expect(textBox).toBeHidden();
  //await page.pause();
  page.on("dialog", (dialog) => dialog.accept());
  await page.locator("#confirmbtn").click();
  await page.locator("#mousehover").hover();

  //iframe
  const iframePage = page.frameLocator("#courses-iframe");
  await iframePage.locator("li a[href*= 'lifetime-access']:visible").click();
  const textValidation = await iframePage.locator(".text h2").textContent();
  console.log(textValidation.split(" ")[1]);
});

test("Screenshot and Visual comparision", async ({ page }) => {
  const textBox = page.locator("#displayed-text");
  const hideButton = page.locator("#hide-textbox");

  await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  await expect(textBox).toBeVisible();
  await page.locator("#displayed-text").screenshot({ path: "textBox.png" });
  await hideButton.click();
  await page.screenshot({ path: "screenshot.png" });
  await expect(textBox).toBeHidden();
});

test.only("Visual comparision", async ({ page }) => {
  await page.goto("https://www.google.com/");
  expect(await page.screenshot()).toMatchSnapshot("google.png");
});
