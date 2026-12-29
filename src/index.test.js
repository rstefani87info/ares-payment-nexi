import { PaymentDatasource } from "@ares/payment-datasource";
import NexiDatasource from "./index.js";

describe("NexiDatasource", () => {
  it("should initialize as a PaymentDatasource", () => {
    const mockAres = {};
    const config = {
      name: "nexi",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new NexiDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(PaymentDatasource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});
