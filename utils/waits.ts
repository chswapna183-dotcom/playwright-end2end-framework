import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';

function escapeRegExp(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function waitForUrlContains(page: Page, partialUrl: string, timeoutMs = 10_000): Promise<void> {
  await expect(page).toHaveURL(new RegExp(escapeRegExp(partialUrl)), { timeout: timeoutMs });
}

export async function waitForVisible(locator: Locator, timeoutMs = 10_000): Promise<void> {
  await expect(locator).toBeVisible({ timeout: timeoutMs });
}

export async function waitForNetworkIdle(page: Page, timeoutMs = 10_000): Promise<void> {
  await page.waitForLoadState('networkidle', { timeout: timeoutMs });
}

