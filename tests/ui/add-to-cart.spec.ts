import { test } from '../../fixtures/ui.fixtures';
import { uiTestData } from '../../test-data/uiTestData';

test.describe('UI - Add to cart', () => {
  test('user can add a product to the cart', async ({ env, loginPage, homePage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(env.ui.credentials.username, env.ui.credentials.password);

    await homePage.expectLoaded();
    await homePage.expectCartCount(0);

    await homePage.addProductToCart(uiTestData.products.backpack);
    await homePage.expectCartCount(1);

    await homePage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectItemInCart(uiTestData.products.backpack);
  });
});

