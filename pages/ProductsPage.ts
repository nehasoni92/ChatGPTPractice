import { Page, Locator } from '@playwright/test';
import { env } from '../config/env';

export class ProductsPage {
    page: Page;
    searchBox: Locator;
    searchButton: Locator;
    viewCartLink: Locator;
    continueShoppingLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.locator("#search_product");
        this.searchButton = page.locator("#submit_search");
        this.viewCartLink = page.locator('.modal-body u')
            .filter({ hasText: 'View Cart' });
        this.continueShoppingLink = page.getByRole('button', { name: 'Continue Shopping' });
    }

    async addToCart(productName: string) {
        const product = this.page
            .locator(".features_items .product-image-wrapper")
            .filter({ hasText: productName });

        await product.locator(".productinfo .add-to-cart").click();
    }


    async goTo() {
        const url = env.PRODUCTS_PAGE_URL;
        if (!url) {
            throw new Error('PRODUCTS_PAGE_URL is required to open the products page');
        }
        await this.page.goto(url);
    }

    async searchProduct(productName: string) {
        await this.searchBox.fill(productName);
        await this.searchButton.click();

    }


    async viewCart() {
        await this.viewCartLink.click();
    }

    async continueShopping() {
        await this.continueShoppingLink.click();
    }

}
