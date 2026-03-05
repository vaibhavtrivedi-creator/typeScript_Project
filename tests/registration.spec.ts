import { expect, Locator, Page, test } from "@playwright/test";
import { Registration } from "../tests/pages/registration";
import { testData } from "../tests/utils/testData";
import { Login } from "../tests/pages/login";




test('Register a new user', async ({ page }) => {

    const registration = new Registration(page);
    await registration.navigateToRegistrationPage();
    await registration.registerUser(
        testData.users.firstname,
        testData.users.lastname,
        testData.users.emailid,
        testData.users.phoneNumber,
        testData.users.password,
        testData.users.dropdownOption
    );
});

test('Validation of Registration fields', async ({ page }) => {
    const registration = new Registration(page);
    await registration.navigateToRegistrationPage();
    await registration.fieldValidation(
        testData.validateFields.firstname,
        testData.validateFields.emailid,
        testData.validateFields.phoneNumber,
        testData.validateFields.password,
        testData.validateFields.confirmPassword
    )
});
test('Validater blank fields on Login Page', async ({ page }) => {
    const login = new Login(page);
    await login.navigateToLoginPage();
    await login.validateRequiredFields();
});
test('Validate Email field on Login Page', async ({ page }) => {
    const login = new Login(page);
    await login.navigateToLoginPage();
    await login.validateInvalidEmail(
        testData.validateEmailField.emailid,
        testData.validateEmailField.password
    );
});
test('Invalid Login Credentials', async ({ page }) => {
    const login = new Login(page);
    await login.navigateToLoginPage();
    await login.validateInvalidCredentials(
        testData.invalidLoginCredentials.emailid,
        testData.invalidLoginCredentials.password
    );
});
test('Login User with valid credentials', async ({ page }) => {
    const login = new Login(page);
    await login.navigateToLoginPage();
    await login.loginUser(
        testData.users.emailid,
        testData.users.password
    );
});
