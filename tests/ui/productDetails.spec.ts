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
    await expect(productDetailsPage.productPrice).toHaveText("Rs. 500");
    await expect(productDetailsPage.productCategory).toHaveText("Category: Women > Tops");
    await expect(productDetailsPage.productAvailability).toContainText('Availability: In Stock');
    await expect(productDetailsPage.productCondition).toHaveText("Condition: New");
    await expect(productDetailsPage.productBrand).toHaveText("Brand: Polo");


  
})