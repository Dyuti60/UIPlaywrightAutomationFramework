const { expect } = require('chai');
import { allure } from 'allure-mocha/runtime';
import Log from '../util/logger';

export default class CommonAssert {

  async isTrue(condition: boolean, message?: string): Promise<void> {
    await allure.step('Verify condition is TRUE', () => {
      expect(condition, message || 'Condition is false')
        .to.be.true;
    });

    Log.info(`GENERIC ASSERT → Condition is true`);
  }

  async isFalse(condition: boolean, message?: string): Promise<void> {
    await allure.step('Verify condition is FALSE', () => {
      expect(condition, message || 'Condition is true')
        .to.be.false;
    });

    Log.info(`GENERIC ASSERT → Condition is false`);
  }

  async isNotNull(value: any, message?: string): Promise<void> {
    await allure.step('Verify value is NOT NULL', () => {
      expect(value, message || 'Value is null')
        .to.not.be.null;
    });

    Log.info(`GENERIC ASSERT → Value not null`);
  }

  async isDefined(value: any, message?: string): Promise<void> {
    await allure.step('Verify value is defined', () => {
      expect(value, message || 'Value is undefined')
        .to.not.be.undefined;
    });

    Log.info(`GENERIC ASSERT → Value defined`);
  }

  async equals(actual: any, expected: any, message?: string): Promise<void> {
    await allure.step('Verify values are equal', () => {
      expect(actual, message || 'Values not equal')
        .to.equal(expected);
    });

    Log.info(`GENERIC ASSERT → Values matched`);
  }
}
