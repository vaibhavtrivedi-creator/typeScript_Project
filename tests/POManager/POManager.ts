import { Page } from "@playwright/test";
import { Registration } from "../pages/registration";
export class POManager {
    page: Page;
    registration: Registration;
    constructor(page: Page) {
        this.page = page;
        this.registration = new Registration(this.page);
    }

    getRegistrationPage() {
        return this.registration;
    }
}
