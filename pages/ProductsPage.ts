import {Page, Locator} from '@playwright/test';
import { env } from '../config/env';

export class ProductsPage {
page: Page;
searchBox: Locator;
searchButton: Locator;

constructor(page: Page) {
    this.page= page;
    this.searchBox = page.locator("#search_product");
    this.searchButton =  this.searchButton = page.locator("#submit_search");
}

async goTo() {
    await this.page.goto(env.PRODUCTS_PAGE_URL);
}

async searchProduct(productName: string) {
    {
        await this.searchBox.fill(productName);
        await this.searchButton.click();
    }


}}