// #region use
import { test, expect } from '../../fixtures/shop';

test.describe.configure({ mode: 'default' });    // these tests share one cart: run them in order
test.use({ shopper: { email: 'isha.kapoor@example.com', password: 'Customer@123', firstName: 'Isha' } });
// Isha's cart is used only here, and only in one browser, so no other test can touch it
test.skip(({ browserName, isMobile }) => browserName !== 'chromium' || isMobile, 'runs in desktop Chromium only');

test('the cart starts empty and a logged-in page is ready', async ({ loggedInPage, shopper, runId }) => {
  console.log(`${shopper.firstName} is logged in (${runId})`);
  await loggedInPage.goto('/cart');
  await expect(loggedInPage.getByTestId('empty-cart')).toBeVisible();
});

test('add one item to the cart', async ({ loggedInPage }) => {
  await loggedInPage.goto('/products?search=mouse');
  await loggedInPage.getByRole('button', { name: 'Add to cart' }).click();
  await expect(loggedInPage.getByTestId('cart-count')).toHaveText('1');
});
// #endregion

// #region override
test.describe('as Ravi', () => {
  test.use({ shopper: { email: 'customer2@qamadeeasy.shop', password: 'Customer@123', firstName: 'Ravi' } });
  test('Ravi has his own cart', async ({ loggedInPage }) => {
    await loggedInPage.goto('/cart');
    await expect(loggedInPage.getByTestId('empty-cart')).toBeVisible();
  });
});
// #endregion
