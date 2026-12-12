import {test, expect} from "@playwright/test"
import { ProductsPage } from "../../pages/ProductsPage";
import {ProductDetailsPage} from "../../pages/ProductDetailsPage";

test("Search for a product and view details", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const productDetailsPage = new ProductDetailsPage(page);
    await productsPage.goTo();
    await productDetailsPage.getProductDetails();
    await expect(page).toHaveTitle("Automation Exercise - Product Details");
    await expect(productDetailsPage.productName).toBeVisible();
    await expect(productDetailsPage.productPrice).toBeVisible();
    await expect(productDetailsPage.productCategory).toBeVisible();
    await expect(productDetailsPage.productAvailability).toBeVisible();
    await expect(productDetailsPage.productCondition).toBeVisible();
    await expect(productDetailsPage.productBrand).toBeVisible();


  
})