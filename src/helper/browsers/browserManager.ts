import { LaunchOptions, chromium, firefox, webkit, Browser } from '@playwright/test';
import { TestConfig } from '../../config/test.config';

const options: LaunchOptions = {
  headless: TestConfig.headless,
  args: [
      '--start-maximized',
      '--force-device-scale-factor=0.9' // 👈 THIS is the key
    ]
};

export const invokeBrowser = async (): Promise<Browser> => {
  switch (TestConfig.browser.toLowerCase()) {
    case 'chrome':
      return chromium.launch(options);
    case 'firefox':
      return firefox.launch(options);
    case 'webkit':
      return webkit.launch(options);
    default:
      throw new Error(`Unsupported browser: ${TestConfig.browser}`);
  }
};
