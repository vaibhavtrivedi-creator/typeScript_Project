import { expect, Locator, Page } from "@playwright/test";
export class Registration {
    page: Page;
    firstName: Locator;
    lastName: Locator;
    email: Locator;
    phone: Locator;
    occupation: Locator;
    gender: Locator;
    password: Locator;
    confirmPassword: Locator;
    checkBox: Locator;
    submitButton: Locator;


    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator("#firstName");
        this.lastName = page.locator("#lastName");
        this.email = page.locator("#userEmail");
        this.phone = page.locator("#userMobile");
        this.occupation = page.locator(".custom-select");
        this.gender = page.locator("input[value='Male']");
        this.password = page.locator("#userPassword");
        this.confirmPassword = page.locator("#confirmPassword");
        this.checkBox = page.locator("input[type='checkbox']");
        this.submitButton = page.locator("#login");


    }
    async navigateToRegistrationPage() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/register");
    }

    async fieldValidation(firstname: string, emailid: string, phoneNumber: string, password: string, confirmPassword: string) {
        await this.submitButton.click();
        let errorMessages = this.page.locator(".invalid-feedback");
        console.log('First Name');
        await expect(errorMessages.nth(0)).toHaveText("*First Name is required");
        console.log('Email');
        await expect(errorMessages.nth(1)).toHaveText("*Email is required");
        console.log('Phone Number');
        await expect(errorMessages.nth(2)).toHaveText("*Phone Number is required");
        console.log('Password');
        await expect(errorMessages.nth(3)).toHaveText("*Password is required");
        console.log('Confirm Password');
        await expect(errorMessages.nth(4)).toHaveText("Confirm Password is required");
        console.log('------------------------ Test -------------------------------------------');

        console.log('First Name');
        await this.firstName.fill(firstname);
        await expect(errorMessages.nth(0)).toHaveText("*First Name must be 3 or more character long");
        await this.email.fill(emailid);
        await expect(errorMessages.nth(1)).toHaveText("*Enter Valid Email");
        await this.phone.fill(phoneNumber);
        await expect(errorMessages.nth(2)).toHaveText("*Phone Number must be 10 digit");
        await this.password.fill(password);
        await this.confirmPassword.fill(confirmPassword);
        await expect(errorMessages.nth(3)).toHaveText("Password and Confirm Password must match with each other.");

    }


    async registerUser(firstname: string, lastname: string, emailid: string, phoneNumber: string, password: string, dropdownOption: string) {
        await this.firstName.fill(firstname);
        await this.lastName.fill(lastname);
        await this.email.fill(emailid);
        await this.phone.fill(phoneNumber);
        await this.occupation.selectOption(dropdownOption);
        await this.gender.check();
        await this.password.fill(password);
        await this.confirmPassword.fill(password);
        await this.checkBox.check();
        await this.submitButton.click();
    }


}