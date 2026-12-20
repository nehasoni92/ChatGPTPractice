import {test, expect} from "@playwright/test"
import {CartPage} from "../../pages/CartPage";
import { ProductsPage } from "../../pages/ProductsPage";

test("Verify adding and removing multiple products", async ({ page }) => {

    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    await productsPage.goTo();
    await productsPage.addToCart("Blue Top");
    await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
    await productsPage.continueShopping();
    await productsPage.addToCart("Winter Top");
    await expect(page.getByText("Your product has been added to cart.")).toBeVisible();
    await productsPage.viewCart();
    await expect(page).toHaveTitle("Automation Exercise - Checkout");
   await expect(cartPage.getProductRow("Blue Top")).toBeVisible();

expect(await cartPage.getProductName("Winter Top")).toBe("Winter Top");
 expect(await cartPage.getProductPrice("Blue Top")).toBe("Rs. 500");
     expect(await cartPage.getProductPrice("Winter Top")).toBe("Rs. 600");
    expect(await cartPage.getProductTotal("Blue Top")).toBe("Rs. 500");   
    expect(await cartPage.getProductTotal("Winter Top")).toBe("Rs. 600");
     expect(await cartPage.getProductQuantity("Blue Top")).toBe("1");
     expect(await cartPage.getProductQuantity("Winter Top")).toBe("1");
     
    await cartPage.removeProduct("Winter Top");
     await expect(
    cartPage.productName.filter({ hasText: "Winter Top" })
).toHaveCount(0);

})