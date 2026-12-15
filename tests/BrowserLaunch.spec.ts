import { test, expect } from '@playwright/test';

test.skip(!process.env.CI, 'Headless mode is only required on CI');

test('launches headless on CI', async ({ browser }, testInfo) => {
  expect(testInfo.project.use.headless).toBe(true);
  expect(browser.isConnected()).toBe(true);
});
