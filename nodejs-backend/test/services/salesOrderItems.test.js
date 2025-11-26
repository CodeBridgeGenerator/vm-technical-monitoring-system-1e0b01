const assert = require("assert");
const app = require("../../src/app");

describe("salesOrderItems service", () => {
  let thisService;
  let salesOrderItemCreated;

  beforeEach(async () => {
    thisService = await app.service("salesOrderItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (salesOrderItems)");
  });

  describe("#create", () => {
    const options = {"salesOrder":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      salesOrderItemCreated = await thisService.create(options);
    });

    it("should create a new salesOrderItem", () => {
      assert.strictEqual(salesOrderItemCreated.salesOrder, options.salesOrder);
assert.strictEqual(salesOrderItemCreated.part, options.part);
assert.strictEqual(salesOrderItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a salesOrderItem by ID", async () => {
      const retrieved = await thisService.get(salesOrderItemCreated._id);
      assert.strictEqual(retrieved._id, salesOrderItemCreated._id);
    });
  });

  describe("#update", () => {
    let salesOrderItemUpdated;
    const options = {"salesOrder":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      salesOrderItemUpdated = await thisService.update(salesOrderItemCreated._id, options);
    });

    it("should update an existing salesOrderItem ", async () => {
      assert.strictEqual(salesOrderItemUpdated.salesOrder, options.salesOrder);
assert.strictEqual(salesOrderItemUpdated.part, options.part);
assert.strictEqual(salesOrderItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let salesOrderItemDeleted;
    beforeEach(async () => {
      salesOrderItemDeleted = await thisService.remove(salesOrderItemCreated._id);
    });

    it("should delete a salesOrderItem", async () => {
      assert.strictEqual(salesOrderItemDeleted._id, salesOrderItemCreated._id);
    });
  });
});