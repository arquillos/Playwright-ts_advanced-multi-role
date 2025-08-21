import { test as setup, type Page } from '@playwright/test'
import LoginPage from '../ui/pages/login'
import pagesUrls from '../utils/pagesUrls';

const adminFile = '.auth/admin.json'
const userFile = '.auth/user.json'

setup('authenticate as admin', async({ page }) => {
    const user = process.env.USERNAME_ADMIN!;
    const password = process.env.PASSWORD_ADMIN!;
    await doLogin(page, user, password);

    await page.context().storageState({ path: adminFile });
});

setup('authenticate as user', async({ page }) => {
    const user = process.env.USERNAME!;
    const password = process.env.PASSWORD!;
    await doLogin(page, user, password);

    await page.context().storageState({ path: userFile});
})

async function doLogin(page: Page, user: string, password: string) {
    const baseURL = setup.info().project.use.baseURL!;
    const loginPage = new LoginPage(page);

    await page.goto(baseURL+pagesUrls.loginPage);
    await loginPage.doLogin(user, password);
    await page.waitForURL(baseURL+pagesUrls.loginPage);
    await loginPage.checkLoggedIn();
}
