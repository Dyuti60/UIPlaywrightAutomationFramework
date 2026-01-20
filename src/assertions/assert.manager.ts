import { Page } from 'playwright';
import APIAssert from '../assertions/api.assert'
import UIAssert from './ui.assert';
import CommonAssert from './common.assert';

export default class AssertManager {
  private apiAssert: APIAssert;
  private uiAssert: UIAssert;
  private commonAssert: CommonAssert;

  constructor(private page: Page) {
    this.uiAssert=new UIAssert(page)
    this.apiAssert=new APIAssert()
    this.commonAssert=new CommonAssert()
  }

  getApiAssert():APIAssert{
    return this.apiAssert
  }

  getUIAssert():UIAssert{
    return this.uiAssert
  }

  getCommonAssert():CommonAssert{
    return this.commonAssert
  }
}
