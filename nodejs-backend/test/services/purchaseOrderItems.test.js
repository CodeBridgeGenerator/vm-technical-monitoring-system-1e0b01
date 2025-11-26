const assert = require("assert");
const app = require("../../src/app");

describe("purchaseOrderItems service", () => {
  let thisService;
  let purchaseOrderItemCreated;

  beforeEach(async () => {
    thisService = await app.service("purchaseOrderItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (purchaseOrderItems)");
  });

  describe("#create", () => {
    const options = {"purchaseOrder":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23,"unitPrice":23};

    beforeEach(async () => {
      purchaseOrderItemCreated = await thisService.create(options);
    });

    it("should create a new purchaseOrderItem", () => {
      assert.strictEqual(purchaseOrderItemCreated.purchaseOrder, options.purchaseOrder);
assert.strictEqual(purchaseOrderItemCreated.part, options.part);
assert.strictEqual(purchaseOrderItemCreated.quantity, options.quantity);
assert.strictEqual(purchaseOrderItemCreated.unitPrice, options.unitPrice);
    });
  });

  describe("#get", () => {
    it("should retrieve a purchaseOrderItem by ID", async () => {
      const retrieved = await thisService.get(purchaseOrderItemCreated._id);
      assert.strictEqual(retrieved._id, purchaseOrderItemCreated._id);
    });
  });

  describe("#update", () => {
    let purchaseOrderItemUpdated;
    const options = {"purchaseOrder":"345345345345345345345","part":"345345345345345345345","quantity":100,"unitPrice":100};

    beforeEach(async () => {
      purchaseOrderItemUpdated = await thisService.update(purchaseOrderItemCreated._id, options);
    });

    it("should update an existing purchaseOrderItem ", async () => {
      assert.strictEqual(purchaseOrderItemUpdated.purchaseOrder, options.purchaseOrder);
assert.strictEqual(purchaseOrderItemUpdated.part, options.part);
assert.strictEqual(purchaseOrderItemUpdated.quantity, options.quantity);
assert.strictEqual(purchaseOrderItemUpdated.unitPrice, options.unitPrice);
    });
  });

  describe("#delete", () => {
  let purchaseOrderItemDeleted;
    beforeEach(async () => {
      purchaseOrderItemDeleted = await thisService.remove(purchaseOrderItemCreated._id);
    });

    it("should delete a purchaseOrderItem", async () => {
      assert.strictEqual(purchaseOrderItemDeleted._id, purchaseOrderItemCreated._id);
    });
  });
});