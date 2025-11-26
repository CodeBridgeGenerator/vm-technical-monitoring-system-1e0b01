const assert = require("assert");
const app = require("../../src/app");

describe("deliveryOrderItems service", () => {
  let thisService;
  let deliveryOrderItemCreated;

  beforeEach(async () => {
    thisService = await app.service("deliveryOrderItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (deliveryOrderItems)");
  });

  describe("#create", () => {
    const options = {"deliveryOrders":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      deliveryOrderItemCreated = await thisService.create(options);
    });

    it("should create a new deliveryOrderItem", () => {
      assert.strictEqual(deliveryOrderItemCreated.deliveryOrders, options.deliveryOrders);
assert.strictEqual(deliveryOrderItemCreated.part, options.part);
assert.strictEqual(deliveryOrderItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a deliveryOrderItem by ID", async () => {
      const retrieved = await thisService.get(deliveryOrderItemCreated._id);
      assert.strictEqual(retrieved._id, deliveryOrderItemCreated._id);
    });
  });

  describe("#update", () => {
    let deliveryOrderItemUpdated;
    const options = {"deliveryOrders":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      deliveryOrderItemUpdated = await thisService.update(deliveryOrderItemCreated._id, options);
    });

    it("should update an existing deliveryOrderItem ", async () => {
      assert.strictEqual(deliveryOrderItemUpdated.deliveryOrders, options.deliveryOrders);
assert.strictEqual(deliveryOrderItemUpdated.part, options.part);
assert.strictEqual(deliveryOrderItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let deliveryOrderItemDeleted;
    beforeEach(async () => {
      deliveryOrderItemDeleted = await thisService.remove(deliveryOrderItemCreated._id);
    });

    it("should delete a deliveryOrderItem", async () => {
      assert.strictEqual(deliveryOrderItemDeleted._id, deliveryOrderItemCreated._id);
    });
  });
});