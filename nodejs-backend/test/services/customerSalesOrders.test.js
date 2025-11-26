const assert = require("assert");
const app = require("../../src/app");

describe("customerSalesOrders service", () => {
  let thisService;
  let customerSalesOrderCreated;

  beforeEach(async () => {
    thisService = await app.service("customerSalesOrders");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (customerSalesOrders)");
  });

  describe("#create", () => {
    const options = {"company":"aasdfasdfasdfadsfadfa","salesOrderId":"new value","salesOrderDate":"new value"};

    beforeEach(async () => {
      customerSalesOrderCreated = await thisService.create(options);
    });

    it("should create a new customerSalesOrder", () => {
      assert.strictEqual(customerSalesOrderCreated.company, options.company);
assert.strictEqual(customerSalesOrderCreated.salesOrderId, options.salesOrderId);
assert.strictEqual(customerSalesOrderCreated.salesOrderDate, options.salesOrderDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a customerSalesOrder by ID", async () => {
      const retrieved = await thisService.get(customerSalesOrderCreated._id);
      assert.strictEqual(retrieved._id, customerSalesOrderCreated._id);
    });
  });

  describe("#update", () => {
    let customerSalesOrderUpdated;
    const options = {"company":"345345345345345345345","salesOrderId":"updated value","salesOrderDate":"updated value"};

    beforeEach(async () => {
      customerSalesOrderUpdated = await thisService.update(customerSalesOrderCreated._id, options);
    });

    it("should update an existing customerSalesOrder ", async () => {
      assert.strictEqual(customerSalesOrderUpdated.company, options.company);
assert.strictEqual(customerSalesOrderUpdated.salesOrderId, options.salesOrderId);
assert.strictEqual(customerSalesOrderUpdated.salesOrderDate, options.salesOrderDate);
    });
  });

  describe("#delete", () => {
  let customerSalesOrderDeleted;
    beforeEach(async () => {
      customerSalesOrderDeleted = await thisService.remove(customerSalesOrderCreated._id);
    });

    it("should delete a customerSalesOrder", async () => {
      assert.strictEqual(customerSalesOrderDeleted._id, customerSalesOrderCreated._id);
    });
  });
});