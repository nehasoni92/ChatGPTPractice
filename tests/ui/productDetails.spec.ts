import {test, expect} from "@playwright/test"
import { ProductsPage } from "../../pages/ProductsPage";
import {ProductDetailsPage} from "../../pages/ProductDetailsPage";

test("Search for a product and view details", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    await productsPage.goTo();
    await page.waitForLoadState('networkidle'); // Wait for the page to fully load
    await productDetailsPage.getProductDetails();
    await expect(page).toHaveTitle("Automation Exercise - Product Details");
    await expect(productDetailsPage.productName).toHaveText("Blue Top");
    
    await expect(productDetailsPage.productCategory).toHaveText("Category: Women > Tops");
    await expect(productDetailsPage.productAvailability).toContainText('Availability: In Stock');
    await expect(productDetailsPage.productCondition).toHaveText("Condition: New");
    await expect(productDetailsPage.productBrand).toHaveText("Brand: Polo");


  
})

test("Verify product price is valid", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    await productsPage.goTo();
    await page.waitForLoadState('networkidle');
    await productDetailsPage.getProductDetails();
    await expect(productDetailsPage.productPrice).toBeVisible();
      const priceText = await productDetailsPage.productPrice.innerText();
      const price = Number(priceText.replace(/[^\d.]/g, ''));
        expect(Number.isFinite(price)).toBe(true);
  expect(price).toBeGreaterThan(0);
})