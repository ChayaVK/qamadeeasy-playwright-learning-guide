import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.beforeEach(async ({ page }) => {
  await page.goto('/playground/upload');
});

test('upload one file', async ({ page }) => {
  // #region one
  await page.getByLabel('Resume').setInputFiles('testdata/resume.txt');   // path from the project folder
  await page.getByRole('button', { name: 'Upload', exact: true }).click();
  await expect(page.getByTestId('uploaded-file')).toHaveText('resume.txt (43 bytes)');
  // #endregion
});

test('upload several files, then clear', async ({ page }) => {
  // #region many
  const photos = page.getByLabel('Photos');
  await photos.setInputFiles(['testdata/photo1.png', 'testdata/photo2.png']);
  await page.getByRole('button', { name: 'Upload all' }).click();
  await expect(page.getByTestId('uploaded-file')).toHaveCount(2);
  console.log(await page.getByTestId('uploaded-file').allTextContents());
  await photos.setInputFiles([]);                                         // empty the input again
  // #endregion
});

test('a hidden input behind a styled button: the file chooser', async ({ page }) => {
  // #region chooser
  const chooserPromise = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'browse' }).click();             // opens the file dialog
  const chooser = await chooserPromise;
  await chooser.setFiles('testdata/resume.txt');                          // answer it
  await expect(page.getByTestId('uploaded-file')).toContainText('resume.txt');
  // #endregion
});

test('a file made in the test, never saved to disk', async ({ page }) => {
  // #region buffer
  await page.getByLabel('Resume').setInputFiles({
    name: 'notes.txt',
    mimeType: 'text/plain',
    buffer: Buffer.from('Made inside the test'),
  });
  await page.getByRole('button', { name: 'Upload', exact: true }).click();
  await expect(page.getByTestId('uploaded-file')).toHaveText('notes.txt (20 bytes)');
  // #endregion
});

test('download a file and check it', async ({ page }) => {
  // #region download
  await page.goto('/playground/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('download-csv').click();
  const download = await downloadPromise;

  console.log('Suggested name:', download.suggestedFilename());
  const saved = path.join('downloads', download.suggestedFilename());
  await download.saveAs(saved);                                  // keep a copy
  const lines = fs.readFileSync(saved, 'utf-8').trim().split('\n');
  console.log('Header:', lines[0]);
  console.log('Rows:', lines.length - 1);
  expect(lines[0]).toContain('name');
  // #endregion
});

test('a file the page builds in the browser', async ({ page }) => {
  // #region blob
  await page.goto('/playground/download');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Make and download notes.json' }).click();
  const download = await downloadPromise;
  const json = JSON.parse(fs.readFileSync(await download.path(), 'utf-8'));
  console.log(download.suggestedFilename(), '→ app:', json.app);
  // #endregion
});
