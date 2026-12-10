import {Page, Locator} from '@playwright/test';
import { env } from '../config/env';
export class LoginPage {
    page: Page;
    email: Locator;
    password: Locator;
    loginButton: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.email = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
        this.password = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
    }

    async goTo()
    {
        await this.page.goto(env.BASE_URL);
    }

    async validLogIn()
    {
        if (!env.LOGIN_EMAIL || !env.LOGIN_PASSWORD) {
        throw new Error("Login email or password is missing in .env file");
    }
        await this.email.fill(env.LOGIN_EMAIL);
        
        await this.password.fill(env.LOGIN_PASSWORD);
        await this.loginButton.click();
    }
}
    