import { Browser, BrowserContext, Page } from 'playwright';
import Log from '../util/logger';

class PageFixture {
  browser?: Browser;
  context?: BrowserContext;
  page?: Page;
  logger?: Log;

  reset() {
    this.browser = undefined;
    this.context = undefined;
    this.page = undefined;
    this.logger = undefined;
  }

  getPage(): Page {
    if (!this.page) {
      throw new Error('Page is not initialized. Check hooks.ts');
    }
    return this.page;
  }

  getContext(): BrowserContext {
    if (!this.context) {
      throw new Error('BrowserContext is not initialized. Check hooks.ts');
    }
    return this.context;
  }

  getBrowser(): Browser {
    if (!this.browser) {
      throw new Error('Browser is not initialized. Check hooks.ts');
    }
    return this.browser;
  }
}

export const pageFixture = new PageFixture();
