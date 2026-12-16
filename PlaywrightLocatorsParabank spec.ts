import { test, expect } from '@playwright/test';

test('ParaBank navigation using Playwright locators', async ({ page }) => {

    // Open ParaBank home page
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // 1. Click on Forgot login info using getByRole()
    await page.getByRole('link', { name: 'Forgot login info?' }).click();

    // 2. Click on ParaBank logo using getByAltText()
    await page.getByAltText('ParaBank').click();

    // 3. Click on Locations using getByText()
    await page.getByText('Locations').first().click();

    // 4. Click on Search icon using getByRole()
    await page.getByAltText( 'Search' ).click();

    // 5. Click on Search textbox using getByPlaceholder()
    await page.getByPlaceholder('Search').click();

    // 6. Enter chennai in the Search textbox
    await page.getByPlaceholder('Search').fill('chennai');

});