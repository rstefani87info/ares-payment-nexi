import { PaymentDatasource } from "@ares/payment-datasource";

export default class NexiDatasource extends PaymentDatasource {
  /**
   * @description doclets.index.nexiDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    super(aReS, dbConfig);
  }
}
