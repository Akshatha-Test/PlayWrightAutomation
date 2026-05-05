const {test, expect, request} = require('@playwright/test');
const {apiUtils} = require('./utils/apiUtils');

let response;

const loginPayload = {userEmail: "sakshatha19@gmail.com", userPassword: "Supernova@19"};
const orderPayload = {orders: [{country: "India", productOrderedId: "6960eac0c941646b7a8b3e68"}]}
const fakebody = {data:[], message:"No Orders"}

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

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*", async route => {
        const response = await page.request.fetch(route.request());
        let body = JSON.stringify(fakebody);
        route.fulfill({
            response,
            body
        });
    });
    

    //Click on My Orders and find the order id created from API and click on view button
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/68539a1e0e7068d3981d56fa");
    await page.locator("tbody").waitFor();
    console.log(await page.locator(".mt-4").textContent());



});