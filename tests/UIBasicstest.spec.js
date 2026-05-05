const { test, expect } = require("@playwright/test");

test("First test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
});

test("Browser context Playwright test", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  //page.route("**/*.css", (route) => route.abort());
  //page.route("**/*.{jpg, png, jpeg}", (route) => route.abort());
  const userName = page.locator("#username");
  const password = page.locator('[type="password"]');
  const signIn = page.locator("#signInBtn");

  //To print the request and response url and status code in the console
  page.on("request", (request) => console.log(request.url()));
  page.on("response", (response) =>
    console.log(response.url(), response.status()),
  );
  const cardTitles = page.locator(".card-body a");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  console.log(await page.title());

  //sign in to the page to validate incorrect message
  await userName.fill("akshatha");
  await password.fill("learning");
  await signIn.click();
  //await page.locator('[style*="block"]').textContent();
  const errorPage = await page.locator('[style*="block"]').textContent();
  await expect(errorPage).toContain("Incorrect");

  //clear and signin again to validate the title of products
  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signIn.click();
  //console.log(await cardTitles.first().textContent());
  //console.log(await cardTitles.nth(1).textContent());
  const allTitles = await cardTitles.allTextContents();
  console.log(allTitles);
});

test("UI controls Playwright test", async ({ page }) => {
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const userName = page.locator("#username");
  const password = page.locator('[type="password"]');
  const documentLink = page.locator("[href*=documents-request]");
  await userName.fill("rahulshettyacademy");
  await password.fill("learning");
  //select the dropdown
  const dropdown = page.locator("select.form-control");
  await dropdown.selectOption("consult");
  // select the radio button
  await page.locator(".radiotextsty").last().click();
  await page.locator("#okayBtn").click();
  console.log(await page.locator(".radiotextsty").last().isChecked());
  await expect(page.locator(".radiotextsty").last()).toBeChecked();
  //await page.pause();
  //select the terms checkbox
  await page.locator("#terms").click();
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  //select the blinking text
  await expect(documentLink).toHaveAttribute("class", "blinkingText");
});

test("@Child windows hadle", async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator("#username");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent("page"), //listen for any new page pending,rejected,fulfilled
    documentLink.click(),
  ]); //new page is opened

  const text = await newPage.locator(".red").textContent();
  const arrayText = text.split("@");
  const domain = arrayText[1].split(" ")[0];
  console.log(domain);
  await page.locator("#username").fill(domain);
  //console.log(await page.locator("#username").textContent());
  console.log(await page.locator("#username").inputValue()); //when there is a dynamic value when switching page
});
