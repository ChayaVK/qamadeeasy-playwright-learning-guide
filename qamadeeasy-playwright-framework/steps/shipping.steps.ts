import { expect } from '../fixtures';
import { When, Then } from './fixtures';

When('I open my cart', async ({ cartPage }) => {
  await cartPage.open();
});

Then('the shipping shows {string}', async ({ page }, shipping: string) => {
  await expect(page.getByTestId('shipping')).toHaveText(shipping); // ₹49 or Free
});
