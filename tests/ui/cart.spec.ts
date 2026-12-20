import {test, expect} from "@playwright/test"
import {CartPage} from "../../pages/CartPage";
import { ProductsPage } from "../../pages/ProductsPage";

test("Add one product to cart", async ({ page }) => {

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goTo();
    await productsPage.addToCart("Blue Top");
    await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
    await productsPage.continueShopping();
    await productsPage.addToCart("Winter Top");
    await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
    await productsPage.viewCart();
    //TODO: fix below errors
    await expect(page).toHaveTitle("Automation Exercise - Checkout");
    await expect(cartPage.productName).first().toHaveText("Winter Top");
    await expect(cartPage.productName).nth(1).toHaveText("Blue Top");
    await expect(cartPage.productPrice).toHaveText("500");
    await expect(cartPage.productQuantity).toHaveText("600");
    await expect(cartPage.productQuantity).toHaveText("1");
    await expect(cartPage.productQuantity).toHaveText("2");
    await expect(cartPage.productTotal).toHaveText("500");
    await expect(cartPage.productTotal).toHaveText("600");
    await cartPage.removeProduct("Winter Top");
     await expect(cartPage.productName).first().toHaveText("Winter Top").toHaveCount(0);

})