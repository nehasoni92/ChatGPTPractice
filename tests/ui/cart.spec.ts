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


    const blueTopPriceText = await cartPage.getProductPrice("Blue Top");
    const blueTopQuantityText = await cartPage.getProductQuantity("Blue Top");
    const blueTopTotalText = await cartPage.getProductTotal("Blue Top");

    const blueTopPrice = Number(blueTopPriceText?.replace(/[^\d.]/g, ''));
    const blueTopQuantity = Number(blueTopQuantityText);
    const blueTopTotal = Number(blueTopTotalText?.replace(/[^\d.]/g, ''));

    expect(blueTopPrice).toBeGreaterThan(0);
    expect(blueTopQuantity).toBe(1);
    expect(blueTopTotal).toBe(blueTopPrice * blueTopQuantity);


    const winterTopPriceText = await cartPage.getProductPrice("Winter Top");
    const winterTopQuantityText = await cartPage.getProductQuantity("Winter Top");
    const winterTopTotalText = await cartPage.getProductTotal("Winter Top");

    const winterTopPrice = Number(winterTopPriceText?.replace(/[^\d.]/g, ''));
    const winterTopQuantity = Number(winterTopQuantityText);
    const winterTopTotal = Number(winterTopTotalText?.replace(/[^\d.]/g, ''));



    expect(winterTopPrice).toBeGreaterThan(0);
    expect(winterTopQuantity).toBe(1);
    expect(winterTopTotal).toBe(winterTopPrice * winterTopQuantity);


    await cartPage.removeProduct("Winter Top");


    await expect(
        cartPage.getProductRow("Winter Top")
    ).toHaveCount(0);

    await expect(
        cartPage.getProductRow("Blue Top")
    ).toBeVisible();

    await expect(cartPage.cartRows).toHaveCount(1);
});