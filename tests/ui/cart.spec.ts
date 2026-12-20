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

 /*expect(await cartPage.getProductPrice("Blue Top")).toBe("Rs. 500");
     expect(await cartPage.getProductPrice("Winter Top")).toBe("Rs. 600");
    expect(await cartPage.getProductTotal("Blue Top")).toBe("Rs. 500");   
    expect(await cartPage.getProductTotal("Winter Top")).toBe("Rs. 600");
     expect(await cartPage.getProductQuantity("Blue Top")).toBe("1");
     expect(await cartPage.getProductQuantity("Winter Top")).toBe("1");*/
     
const BpriceText = await cartPage.getProductPrice("Blue Top");
const BquantityText = await cartPage.getProductQuantity("Blue Top");
const BtotalText = await cartPage.getProductTotal("Blue Top");

const Bprice = Number(BpriceText?.replace(/[^\d.]/g, ''));
const Bquantity = Number(BquantityText);
const Btotal = Number(BtotalText?.replace(/[^\d.]/g, ''));

expect(Bprice).toBeGreaterThan(0);
expect(Bquantity).toBeGreaterThan(0);
expect(Btotal).toBe(Bprice * Bquantity);


const WpriceText = await cartPage.getProductPrice("Winter Top");
const WquantityText = await cartPage.getProductQuantity("Winter Top");
const WtotalText = await cartPage.getProductTotal("Winter Top");

const Wprice = Number(WpriceText?.replace(/[^\d.]/g, ''));
const Wquantity = Number(WquantityText);
const Wtotal = Number(WtotalText?.replace(/[^\d.]/g, ''));

expect(Wprice).toBeGreaterThan(0);
expect(Wquantity).toBeGreaterThan(0);
expect(Wtotal).toBe(Wprice * Wquantity);

const total = Number(BtotalText?.replace(/[^\d.]/g, ''));

expect(Bprice).toBeGreaterThan(0);
expect(Bquantity).toBeGreaterThan(0);
expect(Btotal).toBe(Bprice * Bquantity);


await cartPage.removeProduct("Winter Top");


    await expect(
    cartPage.getProductRow("Winter Top")
).toHaveCount(0);

await expect(
    cartPage.getProductRow("Blue Top")
).toBeVisible();

await expect(cartPage.cartRows).toHaveCount(1);
})