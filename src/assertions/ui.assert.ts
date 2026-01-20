const { expect } = require('chai');
import { Page } from 'playwright';
import { allure } from 'allure-mocha/runtime';
import Log from '../util/logger';

export default class UIAssert {
  constructor(private page: Page) {}
  async titleEquals(
    expectedTitle: string,
    message?: string
  ): Promise<void> {
    const actualTitle = await this.page.title();

    
    await allure.step(`Verify page title is "${expectedTitle}"`, () => {
      expect(actualTitle, message || 'Page title mismatch')
        .to.equal(expectedTitle);
    });

    Log.info(`UI ASSERT → Title matched: ${expectedTitle}`);
  }

  async urlContains(
    partialUrl: string,
    message?: string
  ): Promise<void> {
    const currentUrl = await this.page.url()

    await allure.step(`Verify URL contains "${partialUrl}"`, () => {
      expect(currentUrl, message || 'URL mismatch')
        .to.contain(partialUrl);
    });

    Log.info(`UI ASSERT → URL contains: ${partialUrl}`);
  }

  async elementVisible(
    locator: string,
    message?: string
  ): Promise<void> {
    await allure.step(`Verify element visible: ${locator}`, async () => {
    
      const visible = await this.page.isVisible(locator);
      expect(visible, message || `Element not visible: ${locator}`)
        .to.be.true;
    });

    Log.info(`UI ASSERT → Element visible: ${locator}`);
  }

  async textEquals(
    locator: string,
    expectedText: string,
    message?: string
  ): Promise<void> {
    const actualText = await this.page.textContent(locator);

    await allure.step(`Verify text equals "${expectedText}"`, () => {
      expect(actualText?.trim(), message || 'Text mismatch')
        .to.equal(expectedText);
    });

    Log.info(`UI ASSERT → Text matched: ${expectedText}`);
  }

  async textContains(
    locator: string,
    expectedText: string,
    message?: string
  ): Promise<void> {
    const actualText = await this.page.textContent(locator);

    await allure.step(`Verify text contains "${expectedText}"`, () => {
      expect(actualText, message || 'Text does not contain expected value')
        .to.contain(expectedText);
    });

    Log.info(`UI ASSERT → Text contains: ${expectedText}`);
  }
}
