# Playwright advanced multi-role exmaple
Execute automated UI checks in the Book store application hosted in the server: https://demoqa.com
Example with different users (multi-role) login (user, admin)

## Checks (Specs)
### Login
- tests/ui/specs/login.spec.ts
Steps
- Login into the page
- Check succesfull login
  - Check failing login - invalid username
  - Check failing login - invalid password
These tests log ins into the page using the values from the environment variables:
 - USERNAME
 - PASSWORD

### Profile
- tests/ui/specs/profile-[admin|user].ts
Steps
- auth setup (storing the session in the `.auth` folder)
- Check the sucessful login by browsing to the `profile` page and checking for an error message not displayed

Note: Both test suites can be launched in pararell if the Server app allows multi session (or multi user).

## Executing the tests
### Windows
```bash
set USERNAME=<DemoQA User>
set PASSWORD=<DemoQA Password>
set USERNAME_ADMIN=<DemoQA Admin User>
set PASSWORD_ADMIN=<DemoQA Admin Password>
npx playwright test tests --project=chromium --headed
# or
npx playwright test tests --project=chromium --ui

# Single test suite
npx playwright test tests/ui/specs/profile.with.stored.auth.spec.ts --project=chromium --headed
```

- Predefined scripts
```bash
set USERNAME=<DemoQA User>
set PASSWORD=<DemoQA Password>
set USERNAME_ADMIN=<DemoQA Admin User>
set PASSWORD_ADMIN=<DemoQA Admin Password>
npm run test-ui-user

# or
npm run test-ui-admin
```
See available `scripts` in `package.json` file

