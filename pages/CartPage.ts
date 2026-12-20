import { Page, Locator } from '@playwright/test';
import { env } from '../config/env';

export class CartPage {
    page: Page;
    cartRows: Locator;



    constructor(page: Page) {
        this.page = page;
        this.cartRows = this.page.locator("#cart_info_table tbody tr");

    }

    async goTo() {
        const url = env.CART_PAGE_URL;
        if (!url) {
            throw new Error('CART_PAGE_URL is required to open the cart page');
        }
        await this.page.goto(url);
    }

    async removeProduct(productName: string) {


        const removeButton = this.getProductRow(productName).locator('.cart_quantity_delete');
        await removeButton.click();
    }

    getProductRow(productName: string): Locator {
        return this.cartRows.filter({
            has: this.page.getByRole('link', {
                name: productName,
                exact: true
            })
        });
    }
    async getProductName(productName: string) {
        return this.getProductRow(productName).locator('.cart_description h4').textContent();
    }

    async getProductPrice(productName: string) {
        return this.getProductRow(productName).locator('.cart_price p').textContent();
    }

    async getProductQuantity(productName: string) {
        return this.getProductRow(productName).locator('.cart_quantity').textContent();
    }
    async getProductTotal(productName: string) {
        return this.getProductRow(productName).locator('.cart_total_price').textContent();
    }

}
