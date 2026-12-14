import { $, browser } from '@wdio/globals';

class KeywordEngine {

    async execute(keyword: string, ...args: string[]): Promise<void> {

        switch (keyword) {

            case 'OPEN_BROWSER':
                await browser.url('/');
                break;

            case 'LOGIN':
                await $('#user-name').setValue(args[0]);
                await $('#password').setValue(args[1]);
                await $('#login-button').click();
                break;
            case 'ADD_TO_CART':
                await $(`#add-to-cart-${args[0]}`).click();
                break;

            case 'OPEN_CART':
                await $('.shopping_cart_link').click();
                break;
            case 'VERIFY_TEXT':
                await expect($(args[0])).toHaveText(args[1]);
                break;

            case 'VERIFY_PRODUCT':
                await expect(
                $('.cart_item .inventory_item_name')
                ).toHaveText(args[0]);
                break;

            default:
                throw new Error(`Unknown keyword: ${keyword}`);
        }
    }
}

export default new KeywordEngine();