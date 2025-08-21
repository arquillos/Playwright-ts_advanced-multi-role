import { test } from '@playwright/test'
import ProfilePage from '../pages/profile';
import pages from '../../utils/pagesUrls';

let profilePage : ProfilePage

test.beforeEach(async ({ page }) => {
    await page.goto(pages.profile);
});

// Note: These tests does not work with the demoqa.com page
test.describe('Profile page - Stored Auth - Multi role', () => {
    // Running two tests simultaneously with two different users
    test('Admin and User', async({ browser }) => {
            const adminContext = await browser.newContext({ storageState: '.auth/admin.json' });
            const adminPage = await adminContext.newPage();
            profilePage = new ProfilePage(adminPage);
            await profilePage.checkLoggedIn();

            const userContext = await browser.newContext({ storageState: '.auth/user.json' });
            const userPage = await userContext.newPage();
            profilePage  = new ProfilePage(userPage);
            await profilePage.checkLoggedIn();

            // Important: Close the contexts
            adminContext.close();
            userContext.close();
    });
})