export const ecommerceScenario = [
    {
        keyword: 'OPEN_BROWSER',
        args: []
    },
    {
        keyword: 'LOGIN',
        args: ['standard_user', 'secret_sauce']
    },
    {
        keyword: 'VERIFY_TEXT',
        args: ['.title', 'Products']
    },
    {
        keyword: 'ADD_TO_CART',
        args: ['sauce-labs-backpack']
    },
    {
        keyword: 'OPEN_CART',
        args: []
    },
    {
        keyword: 'VERIFY_PRODUCT',
        args: ['Sauce Labs Backpack']
    }
];