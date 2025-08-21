import { test } from '@playwright/test'
import pagesUrls from '../../utils/pagesUrls'
import ProfilePage from '../pages/profile';

let profilePage: ProfilePage;

test.use ({ storageState: '.auth/admin.json'}); // Reuse the auth credentials for all the tests

test.beforeEach(async ({ page }) => {
    await page.goto(pagesUrls.profile);
});

test.describe('Profile page - Stored Auth - Admin', () => {
    //test.use({ storageState: '.auth/admin.json' }); // Use the auth credentials for this test only

    test('Check logged in', async ({ page }) => {
        profilePage = new ProfilePage(page);
        await profilePage.checkLoggedIn();
    });
});
