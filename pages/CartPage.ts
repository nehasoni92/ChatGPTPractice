import {Page, Locator} from '@playwright/test';
import { env } from '../config/env';

export class CartPage {
    page: Page;
    cartRows: Locator;
    productName: Locator;
    productPrice: Locator;
    productQuantity: Locator;
    productTotal: Locator;
    removeButton: Locator;
    

    constructor(page: Page) {
    this.page = page;        
    this.cartRows = this.page.locator("#cart_info_table tbody tr");
    this.productName = page.locator('.cart_description h4');
    this.productPrice = page.locator('.cart_price p');
     this.productQuantity = page.locator('.cart_quantity');
    this.productTotal = page.locator('.cart_total_price');
    this.removeButton = page.locator('.cart_quantity_delete');
    }

    async goTo() {
        const url = env.CART_PAGE_URL;
        if (!url) {
            throw new Error('CART_PAGE_URL is required to open the cart page');
        }
        await this.page.goto(url);
    }

    async removeProduct(productName: string) {
        
        const productRow = this.page.locator('#cart_info_table tbody tr')
    .filter({ hasText: productName });
    const removeButton = productRow.locator('.cart_quantity_delete');
    await removeButton.click();
    }

    async getProductName() {
        return this.productName.first().textContent();
    }

    async getProductPrice() {
        return this.productPrice.first().textContent();
    }

    async getProductQuantity()
    {
        return this.productQuantity.first().textContent();
    }
    async getProductTotal()
    {
        return this.productTotal.first().textContent();
    }

}
