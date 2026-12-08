import { test, expect } from '@playwright/test';
import fs from 'fs';

test('check what the page sends', async ({ page }) => {
  // #region request
  await page.goto('/login');
  await page.getByLabel('Email').fill('customer@qamadeeasy.shop');
  await page.getByLabel('Password').fill('Customer@123');
  const requestPromise = page.waitForRequest('**/api/auth/login');
  await page.getByRole('button', { name: 'Log in' }).click();
  const request = await requestPromise;

  console.log(request.method(), request.url());
  console.log('Body sent:', request.postDataJSON());
  console.log('Content-Type:', (await request.allHeaders())['content-type']);
  // #endregion
});

test('continue: change a request before it goes', async ({ page }) => {
  // #region continue
  await page.route('**/api/products?limit=5', (route) =>
    route.continue({ url: route.request().url().replace('limit=5', 'limit=2') }),
  );
  await page.goto('/playground/network');
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 2 of 30 products');
  // #endregion
});

test('continue with an extra header', async ({ page }) => {
  // #region headers
  await page.route('**/api/test/echo', async (route) => {
    const headers = { ...route.request().headers(), 'x-test-run': 'chapter-18' };
    await route.continue({ headers });
  });
  await page.goto('/api/test/echo');                           // this endpoint sends back what it got
  const echo = JSON.parse(await page.locator('body').innerText());
  console.log('The server received x-test-run =', echo.headers['x-test-run']);
  // #endregion
});

test('mock from a file, then remove the mock', async ({ page }) => {
  // #region file
  await page.goto('/playground/network');
  await page.route('**/api/products?limit=5', (route) =>
    route.fulfill({ path: 'testdata/products-mock.json' }));    // the answer comes from a file
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 2 of 2 products');

  await page.unrouteAll();                                     // stop mocking
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 5 of 30 products');
  // #endregion
});

test('a slow network: is the loading state shown?', async ({ page }) => {
  // #region slow
  await page.route('**/api/products?limit=5', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 2000));   // hold the request for 2 seconds
    await route.continue();
  });
  await page.goto('/playground/network');
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loading…');
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 5 of 30 products');
  // #endregion
});

test('record the network to a HAR file', async ({ page }) => {
  // #region record
  await page.routeFromHAR('hars/products.har', { url: '**/api/products**', update: true });
  await page.goto('/playground/network');
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 5 of 30 products');
  await page.context().close();                                  // the HAR file is written now
  console.log('HAR saved:', fs.existsSync('hars/products.har'));
  // #endregion
});

test('replay it: no server needed for the API', async ({ page }) => {
  // #region replay
  await page.routeFromHAR('hars/products.har', { url: '**/api/products**', notFound: 'abort' });
  await page.goto('/playground/network');
  await page.getByRole('button', { name: 'Load products' }).click();
  await expect(page.getByTestId('network-result')).toHaveText('Loaded 5 of 30 products');
  // #endregion
});

test('failed requests', async ({ page }) => {
  // #region failed
  page.on('requestfailed', (req) => console.log('FAILED:', req.url(), req.failure()?.errorText));
  await page.route('**/*.svg', (route) => route.abort());
  await page.goto('/playground/broken');
  // #endregion
});

test('the page keeps its own lists of messages and errors', async ({ page }) => {
  // #region lists
  await page.goto('/playground/network');
  await page.getByRole('button', { name: 'Write to the console' }).click();
  await page.getByRole('button', { name: 'Throw a JavaScript error' }).click();
  await expect.poll(async () => (await page.pageErrors()).length).toBe(1);
  const messages = await page.consoleMessages();
  console.log(messages.map((m) => `${m.type()}: ${m.text()}`));
  console.log((await page.pageErrors()).map((e) => e.message));
  // #endregion
});

test('broken links and images', async ({ page, request }) => {
  // #region broken
  await page.goto('/playground/broken');
  const links = await page.locator('main a[href]').evaluateAll(
    (as) => as.map((a) => (a as HTMLAnchorElement).href));
  const broken: string[] = [];
  for (const url of links) {
    const response = await request.get(url);                   // ask the server directly
    if (response.status() >= 400) broken.push(`${response.status()} ${url}`);
  }
  console.log('Broken links:', broken);

  const images = page.locator('main img');
  for (const img of await images.all()) {
    const ok = await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0);
    if (!ok) console.log('Broken image:', await img.getAttribute('src'));
  }
  // #endregion
});
