import dotenv from "dotenv";
dotenv.config();
export const env = {

     BASE_URL: process.env.BASE_URL,
    API_BASE_URL: process.env.API_BASE_URL,
    LOGIN_EMAIL: process.env.LOGIN_EMAIL,
    LOGIN_PASSWORD: process.env.LOGIN_PASSWORD,
    PRODUCTS_PAGE_URL: process.env.PRODUCTS_PAGE_URL,
    CART_PAGE_URL: process.env.CART_PAGE_URL
}
