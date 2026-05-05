const {test, expect, request} = require('@playwright/test');
const {apiUtils} = require('./utils/apiUtils');

let response;

const loginPayload = {userEmail: "sakshatha19@gmail.com", userPassword: "Supernova@19"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}

test.beforeAll(async ()=>
{
    const apiContext = await request.newContext();
    const api = new apiUtils(apiContext, loginPayload);
    response = await api.createOrder(orderPayload);
});

test('Placing a order', async ({page})=>{

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client/");

    //Click on My Orders and find the order id created from API and click on view button
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();
    const orderRows = await page.locator("tbody tr")

    for (let index = 0; index < await orderRows.count(); index++) {
        const rowOrderId = await orderRows.nth(index).locator("th").textContent();
        if (response.orderId.includes(rowOrderId)) {
            await orderRows.nth(index).locator("button").first().click();
            break;
        }        
    }
    
    const orderDetails = await page.locator(".col-text").textContent();
    await expect(response.orderId.includes(orderDetails)).toBeTruthy();

});