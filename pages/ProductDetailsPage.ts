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
        this.productName = page.getByRole('heading', { name: 'Blue Top' });
        this.productPrice = page.getByText('Rs. 500', { exact: true });
        this.productCategory = page.getByText('Category: Women > Tops');
        this.productAvailability = page.getByText('Availability: In Stock');
        this.productCondition = page.getByText('Condition: New');
        this.productBrand = page.getByText('Brand: Polo');
        this.viewProductButton = page.getByRole('link', { name: ' View Product' });
            }

            async goTo() {
                await this.page.goto(env.PRODUCTS_PAGE_URL);
            }

            async getProductDetails() {

               await this.viewProductButton.first().click();

            }


        }
