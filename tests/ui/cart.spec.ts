import { test, expect } from "@playwright/test";
import { CartPage } from "../../pages/CartPage";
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


    const blueToppriceText = await cartPage.getProductPrice("Blue Top");
    const blueTopquantityText = await cartPage.getProductQuantity("Blue Top");
    const blueToptotalText = await cartPage.getProductTotal("Blue Top");

    const blueTopprice = Number(blueToppriceText?.replace(/[^\d.]/g, ''));
    const blueTopquantity = Number(blueTopquantityText);
    const blueToptotal = Number(blueToptotalText?.replace(/[^\d.]/g, ''));

    expect(blueTopprice).toBeGreaterThan(0);
    expect(blueTopquantity).toBe(1);
    expect(blueToptotal).toBe(blueTopprice * blueTopquantity);


    const winterToppriceText = await cartPage.getProductPrice("Winter Top");
    const winterTopquantityText = await cartPage.getProductQuantity("Winter Top");
    const winterToptotalText = await cartPage.getProductTotal("Winter Top");

    const winterTopprice = Number(winterToppriceText?.replace(/[^\d.]/g, ''));
    const winterTopquantity = Number(winterTopquantityText);
    const winterToptotal = Number(winterToptotalText?.replace(/[^\d.]/g, ''));



    expect(winterTopprice).toBeGreaterThan(0);
    expect(winterTopquantity).toBe(1);
    expect(winterToptotal).toBe(winterTopprice * winterTopquantity);


    await cartPage.removeProduct("Winter Top");


    await expect(
        cartPage.getProductRow("Winter Top")
    ).toHaveCount(0);

    await expect(
        cartPage.getProductRow("Blue Top")
    ).toBeVisible();

    await expect(cartPage.cartRows).toHaveCount(1);
});