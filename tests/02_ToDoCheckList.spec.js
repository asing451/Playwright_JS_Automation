import { test, expect } from '@playwright/test';
import { checkListPage } from '../pages/ToDoCheckList';
import { baseUrlPage } from "../pages/ToDoCheckList"

test.beforeEach('base page',async ({page})=>{
const goToWebsite = new baseUrlPage(page)
await goToWebsite.goToURL()

});

test('Test To check basic todo list', async ({ page }) => {
  const checkList = new checkListPage(page)
 // await checkList.goToURL()  
  //await page.getByRole('link', { name: 'React New', exact: true }).click()
  await checkList.textBoxFieldActions("Walk 1 hour")
  await checkList.textBoxFieldActions("Eat breakfast 1 hr")
  await checkList.textBoxFieldActions("drink 3L water")
  await checkList.textBoxFieldActions("Office work")
  await checkList.textBoxFieldActions("practice new skills")
  //page.pause()
});

test('verifyAllButtons', async({page})=>{
  const checkList = new checkListPage(page)
 //verify all buttons
  await checkList.textBoxFieldActions("Walk 1 hour")
  await checkList.verifyAllButtons("All")
  await checkList.verifyAllButtons("Active")
  await checkList.verifyAllButtons("Completed")
});