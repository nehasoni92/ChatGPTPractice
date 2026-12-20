import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("login", async ({ page }) => {



    const loginPage = new LoginPage(page);

    await loginPage.goTo();
    await loginPage.validLogIn();
    await expect(
        page.getByRole('link', { name: 'LogOut' })
    ).toBeVisible();

});



