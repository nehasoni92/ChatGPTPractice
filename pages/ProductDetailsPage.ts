import {Page, Locator} from '@playwright/test';
import { env } from '../config/env';

export class ProductDetailsPage {
    page: Page;
    productName: Locator;
    productPrice: Locator;
    productCategory: Locator;
    productAvailability: Locator;
    productCondition: Locator;
    productBrand: Locator;
    viewProductButton: Locator;
    
    constructor(page: Page) {

        this.page = page;
        this.productName = this.productPrice = page.locator('.product-information span > span').first();
        this.productPrice = page.locator("//span[starts-with(text(),'Rs.')]");;
        this.productCategory = page.locator('.product-information p')
    .filter({ hasText: /^Category:/ });
        this.productAvailability = page.locator('.product-information p').filter({ hasText: /^Availability:/ });
        this.productCondition = page.locator('.product-information p').filter({ hasText: /^Condition:/ });
        this.productBrand = page.locator('.product-information p').filter({ hasText: /^Brand:/ });
        this.viewProductButton = page.getByRole('link', { name: ' View Product' });
            }

            async goTo() {
                await this.page.goto(env.PRODUCTS_PAGE_URL);
            }

            async getProductDetails() {

               await this.viewProductButton.first().click();

            }


        }
