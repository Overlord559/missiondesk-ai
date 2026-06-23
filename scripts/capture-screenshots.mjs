/**
 * One-off Playwright screenshot capture — uses npx playwright, not in package.json.
 * Run: node scripts/capture-screenshots.mjs
 */
import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'docs', 'screenshots');
const baseUrl = process.env.MISSIONDESK_URL ?? 'http://localhost:5173/missiondesk-ai/';

const genericTicket = `Customer: Alex Rivera
Department: Operations
Topic: Teams audio device not detected
Priority: P3
Business Impact: User cannot join client calls with headset audio.
Work Hindered: Partially
Details: Teams does not detect the user's USB headset. Windows sound settings show the device. Browser audio works. User already restarted Teams.`;

mkdirSync(outDir, { recursive: true });

async function shot(page, name, opts = {}) {
  const path = join(outDir, name);
  await page.screenshot({ path, ...opts });
  console.log('saved', path);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  await page.goto(baseUrl, { waitUntil: 'networkidle' });

  // 01 hero
  await shot(page, '01-hero.png', {
    clip: await page.locator('#screenshot-hero').boundingBox(),
  });

  // Load sample + analyze
  await page.getByRole('button', { name: 'Load Sample Ticket' }).click();
  await page.getByRole('button', { name: 'Analyze Ticket' }).click();
  await page.waitForSelector('#screenshot-resolution-builder');

  // 02 ticket intake — scroll to intake panel
  const intake = page.locator('text=Raw Ticket Intake').first();
  await intake.scrollIntoViewIfNeeded();
  await shot(page, '02-ticket-intake.png', {
    fullPage: false,
  });

  // Mark steps on shared mailbox flow (post-polish labels: ✓ Worked, ✕ Did Not Work, + New Info)
  const workedButtons = page.getByRole('button', { name: /Worked/ });
  await workedButtons.nth(0).click();
  await workedButtons.nth(1).click();
  await workedButtons.nth(2).click();
  await page.getByRole('button', { name: /Did Not Work/ }).nth(2).click();
  await page.getByRole('button', { name: '+ New Info' }).nth(3).click();
  await page.getByPlaceholder(/Describe new symptom/).fill('OWA shows current mail; desktop cache stale.');
  await page.getByRole('button', { name: 'Save New Info' }).click();
  await page.getByRole('button', { name: 'Confirm Resolved' }).click();

  // 03 troubleshooting path
  await page.locator('text=Resolution Path').first().scrollIntoViewIfNeeded();
  await shot(page, '03-troubleshooting-path.png');

  // 04 resolution builder
  await page.locator('#screenshot-resolution-builder').scrollIntoViewIfNeeded();
  await shot(page, '04-resolution-builder.png', {
    clip: await page.locator('#screenshot-resolution-builder').boundingBox(),
  });

  // 05 kb draft
  await page.locator('#screenshot-kb-draft').scrollIntoViewIfNeeded();
  await shot(page, '05-kb-draft.png', {
    clip: await page.locator('#screenshot-kb-draft').boundingBox(),
  });

  // 06 generic fallback
  await page.getByRole('button', { name: 'Reset Session' }).click();
  await page.locator('#raw-ticket').fill(genericTicket);
  await page.getByRole('button', { name: 'Analyze Ticket' }).click();
  await page.waitForSelector('text=Resolution Path');
  await page.locator('#screenshot-copilot').scrollIntoViewIfNeeded();
  await shot(page, '06-generic-fallback.png');

  // 07 ops dashboard
  await page.getByRole('tab', { name: 'Ops Dashboard' }).click();
  await page.waitForSelector('#screenshot-full-dashboard');
  await page.locator('#screenshot-full-dashboard').scrollIntoViewIfNeeded();
  await shot(page, '07-ops-dashboard.png');

  // 08 metrics
  await page.locator('#screenshot-metrics').scrollIntoViewIfNeeded();
  await shot(page, '08-metrics.png', {
    clip: await page.locator('#screenshot-metrics').boundingBox(),
  });

  // 09 mobile
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole('tab', { name: 'Resolve Ticket' }).click();
  await page.waitForSelector('#screenshot-copilot');
  await shot(page, '09-mobile.png', { fullPage: true });

  await browser.close();
  console.log('All screenshots captured.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
