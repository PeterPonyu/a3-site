import { createHash } from 'node:crypto';
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => { await page.goto('./', { waitUntil: 'networkidle' }); });

test('draws human ubiquitin with the published BLOSUM62 matrix', async ({ page }) => {
  const { sequence, table } = await page.evaluate(() => {
    const { SEQ, blosum } = window.plate, order = [...'ARNDCQEGHILKMFPSTWYV'];
    return { sequence: SEQ, table: order.map((a) => `${a} ${order.map((b) => blosum(a, b)).join(' ')}`).join('\n') };
  });
  /* human ubiquitin, UniProt P0CG48, one of its repeats */
  expect(sequence).toBe('MQIFVKTLTGKTITLEVEPSDTIENVKAKIQDKEGIPPDQQRLIFAGKQLEDGRTLSDYNIQKESTLHLVLRLRGG');
  expect(createHash('sha256').update(table).digest('hex')).toBe('7391a97e3598a1bf317066776c4ade12aa26d92bb5260b64b8de9449bdbdef8e');
});

test('says that it shows no model scores', async ({ page }) => {
  await expect(page.locator('#plate')).toContainText('No model scores are shown.');
});

test('the fields, the buttons and the arrow keys choose a substitution', async ({ page }) => {
  await expect(page.locator('#code')).toHaveText('I44A');
  await page.getByLabel('New residue').selectOption('W');
  await expect(page.locator('#code')).toHaveText('I44W');
  await page.getByRole('button', { name: 'One position back' }).click();
  await expect(page.locator('#code')).toHaveText('L43W');
  await page.locator('#matrix').focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(page.locator('#code')).toHaveText('F45W');
  await page.getByRole('button', { name: 'Ile 30 to Ala' }).click();
  await expect(page.locator('#code')).toHaveText('I30A');
});
