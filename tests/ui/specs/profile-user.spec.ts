import { test } from '@playwright/test'
import pagesUrls from '../../utils/pagesUrls'
import ProfilePage from '../pages/profile';

let profilePage: ProfilePage;

test.use ({ storageState: '.auth/user.json'}); // Reuse the auth credentials for all the tests

test.beforeEach(async ({ page }) => {
    await page.goto(pagesUrls.profile);
    profilePage = new ProfilePage(page);
});

test.describe('Profile page - Stored Auth - User', () => {
    //test.use({ storageState: '.auth/user.json' }); // Use the auth credentials for this test only

    test('Check logged in', async () => {
        await profilePage.checkLoggedIn();
    });
});
