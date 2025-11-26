const assert = require("assert");
const app = require("../../src/app");

describe("customerPurchaseOrders service", () => {
  let thisService;
  let customerPurchaseOrderCreated;

  beforeEach(async () => {
    thisService = await app.service("customerPurchaseOrders");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (customerPurchaseOrders)");
  });

  describe("#create", () => {
    const options = {"quotation":"aasdfasdfasdfadsfadfa","purchaseOrderDate":1764160737183,"deliveryDate":1764160737184,"purchaseOrderId":"new value"};

    beforeEach(async () => {
      customerPurchaseOrderCreated = await thisService.create(options);
    });

    it("should create a new customerPurchaseOrder", () => {
      assert.strictEqual(customerPurchaseOrderCreated.quotation, options.quotation);
assert.strictEqual(customerPurchaseOrderCreated.purchaseOrderDate, options.purchaseOrderDate);
assert.strictEqual(customerPurchaseOrderCreated.deliveryDate, options.deliveryDate);
assert.strictEqual(customerPurchaseOrderCreated.purchaseOrderId, options.purchaseOrderId);
    });
  });

  describe("#get", () => {
    it("should retrieve a customerPurchaseOrder by ID", async () => {
      const retrieved = await thisService.get(customerPurchaseOrderCreated._id);
      assert.strictEqual(retrieved._id, customerPurchaseOrderCreated._id);
    });
  });

  describe("#update", () => {
    let customerPurchaseOrderUpdated;
    const options = {"quotation":"345345345345345345345","purchaseOrderDate":null,"deliveryDate":null,"purchaseOrderId":"updated value"};

    beforeEach(async () => {
      customerPurchaseOrderUpdated = await thisService.update(customerPurchaseOrderCreated._id, options);
    });

    it("should update an existing customerPurchaseOrder ", async () => {
      assert.strictEqual(customerPurchaseOrderUpdated.quotation, options.quotation);
assert.strictEqual(customerPurchaseOrderUpdated.purchaseOrderDate, options.purchaseOrderDate);
assert.strictEqual(customerPurchaseOrderUpdated.deliveryDate, options.deliveryDate);
assert.strictEqual(customerPurchaseOrderUpdated.purchaseOrderId, options.purchaseOrderId);
    });
  });

  describe("#delete", () => {
  let customerPurchaseOrderDeleted;
    beforeEach(async () => {
      customerPurchaseOrderDeleted = await thisService.remove(customerPurchaseOrderCreated._id);
    });

    it("should delete a customerPurchaseOrder", async () => {
      assert.strictEqual(customerPurchaseOrderDeleted._id, customerPurchaseOrderCreated._id);
    });
  });
});