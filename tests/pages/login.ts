import { expect, Locator, Page } from "@playwright/test";
export class Login {
    page: Page;
    emailInput: Locator
    passwordInput: Locator;
    loginButton: Locator
    errorMessage: Locator;
    toastMessage: Locator;



    constructor(page: Page) {
        this.page = page;

        // Locators
        this.emailInput = page.locator('#userEmail');
        this.passwordInput = page.locator('#userPassword');
        this.loginButton = page.locator('#login');
        this.errorMessage = page.locator('.invalid-feedback');
        this.toastMessage = page.locator('#toast-container');
    }

    // Navigation
    async navigateToLoginPage() {
        await this.page.goto('https://rahulshettyacademy.com/client/#/auth/login');
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    // Reusable action
    async submitLogin(email: string, password: string) {
        if (email !== undefined) {
            await this.emailInput.fill(email);
        }
        if (password !== undefined) {
            await this.passwordInput.fill(password);
        }
        await this.clickLoginButton();
    }

    // Validation: Empty fields
    async validateRequiredFields() {
        await this.clickLoginButton();

        await expect(this.errorMessage.filter({ hasText: 'Email is required' }))
            .toBeVisible();

        await expect(this.errorMessage.filter({ hasText: 'Password is required' }))
            .toBeVisible();
    }

    // Validation: Invalid email
    async validateInvalidEmail(email: string, password: string) {
        await this.submitLogin(email, password);

        await expect(this.errorMessage.filter({ hasText: 'Enter Valid Email' }))
            .toBeVisible();
    }

    // Validation: Invalid credentials
    async validateInvalidCredentials(email: string, password: string) {
        await this.submitLogin(email, password);

        await expect(this.toastMessage.filter({ hasText: 'Incorrect email or password.' }))
            .toBeVisible();
    }

    // Valid login
    async loginUser(email: string, password: string) {
        await this.submitLogin(email, password);

        await expect(this.page)
            .toHaveURL("https://rahulshettyacademy.com/client/#/dashboard/dash");
    }
}