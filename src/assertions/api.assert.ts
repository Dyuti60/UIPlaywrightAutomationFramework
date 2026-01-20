const { expect } = require('chai');
import { allure } from 'allure-mocha/runtime';
import Log from '../util/logger';

export default class APIAssert {

  async statusCode(
    actual: number,
    expected: number,
    message?: string
  ): Promise<void> {
    await allure.step(`Verify status code is ${expected}`, () => {
      expect(actual, message || 'Status code mismatch')
        .to.equal(expected);
    });

    Log.info(`API ASSERT → Status code matched: ${expected}`);
  }

  async hasKey(
    responseBody: any,
    key: string,
    message?: string
  ): Promise<void> {
    await allure.step(`Verify response has key "${key}"`, () => {
      expect(responseBody, message || `Missing key: ${key}`)
        .to.have.property(key);
    });

    Log.info(`API ASSERT → Key exists: ${key}`);
  }

  async valueEquals(
    actual: any,
    expected: any,
    message?: string
  ): Promise<void> {
    await allure.step(`Verify value equals expected`, () => {
      expect(actual, message || 'Value mismatch')
        .to.equal(expected);
    });

    Log.info(`API ASSERT → Value matched`);
  }

  async arrayNotEmpty(
    array: any[],
    message?: string
  ): Promise<void> {
    await allure.step(`Verify array is not empty`, () => {
      expect(array, message || 'Array is empty')
        .to.be.an('array').that.is.not.empty;
    });

    Log.info(`API ASSERT → Array not empty`);
  }
}
