import { test } from '../../fixtures/ui.fixtures';
import { randomInt, randomString } from '../../utils/dataGenerator';
import { uiTestData } from '../../test-data/uiTestData';

test.describe('UI - Checkout flow', () => {
  test('user can checkout successfully', async ({ env, loginPage, homePage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(env.ui.credentials.username, env.ui.credentials.password);
    await homePage.expectLoaded();

    await homePage.addProductToCart(uiTestData.products.backpack);
    await homePage.goToCart();

    await cartPage.expectLoaded();
    await cartPage.expectItemInCart(uiTestData.products.backpack);

    await cartPage.proceedToCheckout();
    await cartPage.fillCheckoutInformation(`John_${randomString(5)}`, `Doe_${randomString(5)}`, String(randomInt(10000, 99999)));
    await cartPage.finishCheckout();
    await cartPage.expectCheckoutComplete();
  });
});

