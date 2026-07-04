// import { test, expect } from '@playwright/test';


// import { baseUrlPage } from "../pages/ToDoCheckList"

// //let context

// // test.beforeAll(async({context})=>{
// //     await context.tracing.start(
// //         {
// //             snapshots: true,
// //             screenshots: true
// //         });
// // })
// // test('has title', async ({ page }) => {
// //   await page.goto('https://playwright.dev/');

// //   // Expect a title "to contain" a substring.
// //   await expect(page).toHaveTitle(/Playwright/);
// // }); 

// test.beforeEach('base page',async ({page})=>{
// const goToWebsite = new baseUrlPage(page)
// await goToWebsite.goToURL()

// });
// test('base page title',async ({page})=>{
// const goToWebsite = new baseUrlPage(page)
// await expect(page).toHaveTitle(/TVC/);

// });

// // test.afterAll(async()=>{
// //     await context.tracing.stop({path : 'trace.zip'})
// // })
