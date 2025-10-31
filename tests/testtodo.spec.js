import { test, expect } from '@playwright/test';

//TC01: test title và data trong list khi trang mới load:
test.beforeEach(async ({ page }) => {
    let url = 'https://dummy-demo-njndex.web.app/todo-list'
  await page.goto(url);
  await expect(page).toHaveTitle(/Todo List/); 
  await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();

})

 test.describe('Todo', () => {
  test('todo', async ({ page }) => {
    const Todolist = page.getByPlaceholder('What needs to be done?');
    const TODO_ITEM_1 = 'test1'; 
    const TODO_ITEM_2 = 'test2';
    const TODO_ITEM_3 = 'test3';
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    //TC02: Có thể nhập vào textbox

    await input.fill(TODO_ITEM_1);
    await page.getByRole('button', { name: 'Add' }).click();
    await input.fill(TODO_ITEM_2);
    await page.getByRole('button', { name: 'Add' }).click();
    await input.fill(TODO_ITEM_3);
    await page.getByRole('button', { name: 'Add' }).click();
    const nametodo = page.getByRole('listitem');
    await expect(nametodo).toHaveCount(3);
    await expect(nametodo.nth(0)).toHaveText(TODO_ITEM_1);
    await expect(nametodo.nth(1)).toHaveText(TODO_ITEM_2);
    await expect(nametodo.nth(2)).toHaveText(TODO_ITEM_3);

    const itemcheckONOFF = page.locator(`li:has-text("${TODO_ITEM_1}")`);
    await itemcheckONOFF.locator('.w-6.h-6.rounded-full').click(); 

      //TC03:Nhấn button all tất cả data được hiển thị
    await page.getByRole('button', { name: 'All' }).click();
    await expect(nametodo).toHaveCount(3);

    //TC04:Nhấn button active chỉ hiển thị data chưa hoàn thành
    await nametodo.nth(0).getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Active' }).click();
    await expect(nametodo).toHaveCount(2);

    //TC05: Nhấn button completed chỉ hiển thị data đã hoàn thành
    ////////
    await page.getByRole('button', { name: 'Completed' }).click();
    await expect(nametodo).toHaveCount(1);   
  
    // TC06: Có thể check on/off checkbox data:
    const checkboxSelector = itemcheckONOFF.locator('.w-6.h-6.rounded-full');
    await checkboxSelector.click(); 
    await expect(itemcheckONOFF).toHaveCount(0);

    await page.getByRole('button', { name: 'All' }).click();
    await expect(nametodo).toHaveCount(3);

 //TC07: Có thể xóa từng item:
    await itemcheckONOFF.getByRole('button', { name: /Delete/i }).click();
    await expect(nametodo).toHaveCount(2);

 //TC08: Có thể xóa tất cả item đã hoàn thành:
    const itemcheckONOFF2 = page.locator(`li:has-text("${TODO_ITEM_2}")`);
    await itemcheckONOFF2.locator('.w-6.h-6.rounded-full').click();
    await page.getByRole('button', { name: 'Active' }).click();
    await page.getByRole('button', { name: 'Completed' }).click();
    await itemcheckONOFF2.getByRole('button', { name: /Delete/i }).click();
    await expect(nametodo).toHaveCount(1);  

    });
});


    