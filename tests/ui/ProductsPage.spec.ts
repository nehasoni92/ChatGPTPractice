import {test, expect} from "@playwright/test"
import { ProductsPage } from "../../pages/ProductsPage";

test("Search for a product", async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goTo();
    await new Promise(resolve => setTimeout(resolve, 2000)); // Wait for 2 seconds to ensure the page is fully loaded
    await productsPage.searchProduct("Blue Top");
    });

