import { test, expect, chromium } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';
import loginTestData from '../TestData/LoginTestData.json';
import logger from '../Utils/Logger.spec.js';

test.describe.serial('Login Tests', () => {

    let browser;
    let context;
    let page;
    let loginPage;

    test.beforeAll(async () => {

        // Launch browser only once
        browser = await chromium.launch({
           
        });

        // Create context and page only once
        context = await browser.newContext();
        page = await context.newPage();

        loginPage = new LoginPage(page);

        // Open application once
        await loginPage.gotoURL();
    });

    test.afterAll(async () => {

        // Close browser after all tests
        await browser.close();
    });

    test.beforeEach(async () => {

        // Optional: refresh page before every test
        await page.reload();
    });

    test('empty username and password', async () => {

        logger.info('Starting empty username and password test');

        await loginPage.login('', '');

        await expect(loginPage.loginErrorMessage).toBeVisible();

        logger.info('Empty username and password test completed');
    });

    test('empty password', async () => {

        logger.info('Starting empty password test');

        await loginPage.login(loginTestData.Valid_user.username,'');

        await expect(loginPage.loginErrorMessage).toBeVisible();

        logger.info('Empty password test completed');
    });


    test('empty username', async ({}) => {
        logger.info('Starting empty username test');
        await loginPage.login('', loginTestData.Valid_user.password);
        await expect(loginPage.loginErrorMessage).toBeVisible();
        logger.info('Empty username test completed');
    });


    test('Invalid Login Test', async ({}) => {
        logger.info('Starting Invalid Login Test');
        await loginPage.login(loginTestData.Invalid_user.username, loginTestData.Invalid_user.password);
        await expect(loginPage.loginErrorMessage).toBeVisible();
        logger.info('Invalid Login Test completed');
    });

    test('Invalid Login Test 2', async ({}) => {
        logger.info('Starting Invalid Login Test');
        await loginPage.login(loginTestData.Invalid_user.username, loginTestData.Invalid_user.password);
        await expect(loginPage.loginErrorMessage).toBeVisible();
        logger.info('Invalid Login Test completed');
    });


test('Valid Login Test', async ({}) => {

    logger.info('Starting Login Test');
    // const loginPage = new LoginPage(page);
    // await loginPage.gotoURL();
    await loginPage.login(loginTestData.Valid_user.username, loginTestData.Valid_user.password);
    await expect(loginPage.loginSuccessMessage).toBeVisible();
    logger.info('Login Test completed successfully');
})

});