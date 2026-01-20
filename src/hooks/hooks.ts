import { before, beforeEach, afterEach, after } from 'mocha';
import { Browser, BrowserContext, Page } from 'playwright';
import { pageFixture } from '../fixtures/pageFixture';
import Log from '../util/logger';
import { allure } from 'allure-mocha/runtime';
import fs from 'fs';
import path from 'path';

import { invokeBrowser } from '../helper/browsers/browserManager';
import { loadEnv } from '../helper/env/env.loader';
import { TestConfig } from '../config/test.config';
import NetworkLogger from '../helper/debug/network.logger';

/* ---------- Globals ---------- */
let browser: Browser | undefined;

/* ---------- Helpers ---------- */
function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function isApiTest(testPath?: string): boolean {
  return testPath?.includes('/api/') ?? false;
}

function isUiTest(testPath?: string): boolean {
  return testPath?.includes('/ui/') ?? false;
}

/* ---------- GLOBAL BEFORE ---------- */
before(async () => {
  loadEnv();

  ensureDir(TestConfig.screenshotDir);
  ensureDir(TestConfig.videoDir);
  ensureDir(TestConfig.traceDir);
  ensureDir('logs');

  Log.info('==============================');
  Log.info('TEST EXECUTION STARTED');
  Log.info('==============================');

  allure.parameter('framework', 'Playwright + Mocha');
  allure.parameter('language', 'TypeScript');
});

/* ---------- BEFORE EACH ---------- */
beforeEach(async function () {
  const testPath = this.currentTest?.file;
  const testName = this.currentTest?.fullTitle() ?? 'unknown-test';

  Log.info(`STARTING TEST → ${testName}`);

  allure.parameter('testType', isApiTest(testPath) ? 'API' : 'UI');
  allure.parameter('testName', testName);

  /* ---------- API TEST SETUP ---------- */
  if (isApiTest(testPath)) {
    // No browser, no context, no page
    pageFixture.reset();
    return;
  }

  /* ---------- UI TEST SETUP ---------- */
  browser = await invokeBrowser();

  const context: BrowserContext = await browser.newContext({
    viewport: null, // REAL browser window (no shrink)
    recordVideo: { dir: TestConfig.videoDir }
  });

  await context.tracing.start({
    screenshots: true,
    snapshots: true,
    sources: true
  });

  const page: Page = await context.newPage();
  page.setDefaultTimeout(TestConfig.timeouts.action);
  page.setDefaultNavigationTimeout(TestConfig.timeouts.navigation);

  NetworkLogger.init(page);

  pageFixture.browser = browser;
  pageFixture.context = context;
  pageFixture.page = page;
  pageFixture.logger = Log;
});

/* ---------- AFTER EACH ---------- */
afterEach(async function () {
  const testPath = this.currentTest?.file;
  const testName = this.currentTest?.fullTitle() ?? 'unknown-test';
  const status = this.currentTest?.state;

  /* ---------- API TEST CLEANUP ---------- */
  if (isApiTest(testPath)) {
    if (status === 'failed') {
      allure.attachment(
        'API Failure Logs',
        fs.existsSync('logs/app.log')
          ? fs.readFileSync('logs/app.log')
          : 'No logs',
        'text/plain'
      );
    }

    Log.info(`FINISHED API TEST → ${testName}`);
    return;
  }

  /* ---------- UI TEST CLEANUP ---------- */
  let videoPath: string | undefined;
  const tracePath = path.join(
    TestConfig.traceDir,
    `${testName.replace(/[^a-z0-9]/gi, '_')}.zip`
  );

  try {
    if (pageFixture.context) {
      await pageFixture.context.tracing.stop({ path: tracePath });
    }

    if (fs.existsSync(tracePath)) {
      allure.attachment(
        'Playwright Trace',
        fs.readFileSync(tracePath),
        'application/zip'
      );
    }

    if (pageFixture.page) {
      const screenshot = await pageFixture.page.screenshot();
      allure.attachment('Screenshot', screenshot, 'image/png');
      videoPath = await pageFixture.page.video()?.path();
    }

    if (status === 'failed') {
      const failures = NetworkLogger.getFailedRequests();
      if (failures.length) {
        allure.attachment(
          'Failed Network Calls',
          JSON.stringify(failures, null, 2),
          'application/json'
        );
      }
    }
  } finally {
    if (pageFixture.page) await pageFixture.page.close();
    if (pageFixture.context) await pageFixture.context.close();
    if (pageFixture.browser) await pageFixture.browser.close();

    NetworkLogger.clear();
    pageFixture.reset();
  }

  // Attach video AFTER browser close
  if (videoPath && fs.existsSync(videoPath)) {
    const size = fs.statSync(videoPath).size;
    if (size > 0) {
      allure.attachment('Video', fs.readFileSync(videoPath), 'video/webm');
    }
  }

  Log.info(`FINISHED UI TEST → ${testName} | STATUS: ${status}`);
});

/* ---------- GLOBAL AFTER ---------- */
after(async () => {
  Log.info('==============================');
  Log.info('TEST EXECUTION FINISHED');
  Log.info('==============================');
});
