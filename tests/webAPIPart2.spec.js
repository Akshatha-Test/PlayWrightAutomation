//This test explains how we can add login to before all and use in every test with storagestate
const {test, expect} = require('@playwright/test');
let webContext;

test.beforeAll(async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");

    const userEmail = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const login = page.locator('#login');

    await userEmail.fill('sakshatha19@gmail.com');
    await password.fill('Supernova@19');
    await login.click();
    await page.waitForLoadState("networkidle");
    await context.storageState({path: "state.json"});
    webContext = await browser.newContext({storageState: "state.json"});
});

test('Client App Playwright test', async () => {
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client/");

    const products = page.locator(".card-body");
    const productName = 'ZARA COAT 3';
    const email = 'sakshatha19@gmail.com';

    await page.locator('.card-body b').first().waitFor(); //If networkIdle doesnt work
    const titles = await page.locator('.card-body b').allTextContents();
    console.log(titles);

    const count = await products.count();

    for (let index = 0; index < count; index++) {
       if (await products.nth(index).locator("b").textContent() === productName) {
        // nth.loctor searches the element starting from the product div and until the end of div so it will find the locator b
        await products.nth(index).locator("text= Add To Cart").click();
        break;
        }
    }
    await page.locator(".btn.btn-custom[routerlink='/dashboard/cart']").click();
    await page.locator('div li').first().waitFor();
    const cartProduct = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
    expect(cartProduct).toBeTruthy();
    await page.locator("text=Checkout").click();

    //assignmnet to fill the credit card information
    await expect(page.locator("input[value='4542 9931 9292 2293']")).toHaveValue("4542 9931 9292 2293");


    await page.locator("input[placeholder='Select Country']").pressSequentially("ind", {delay:100});
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const dropdownCount = await dropdown.locator("button").count();
    for (let index = 0; index < dropdownCount; index++) {
        const text = await dropdown.locator("button").nth(index).textContent();
        if (text === ' India') {
            await dropdown.locator("button").nth(index).click();
            break;   
        }    
    }
    
    await expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
    await page.locator(".action__submit").click();

    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
    console.log(orderId);

    //assignment orders page
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const orderRows = await page.locator("tbody tr")

    for (let index = 0; index < await orderRows.count(); index++) {
        const rowOrderId = await orderRows.nth(index).locator("th").textContent();
        if (orderId.includes(rowOrderId)) {
            await orderRows.nth(index).locator("button").first().click();
            break;
        }        
    }
    
    const orderDetails = await page.locator(".col-text").textContent();
    await expect(orderId.includes(orderDetails)).toBeTruthy();

});