const assert = require("assert");
const app = require("../../src/app");

describe("memWarehouseParts service", () => {
  let thisService;
  let memWarehousePartCreated;

  beforeEach(async () => {
    thisService = await app.service("memWarehouseParts");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memWarehouseParts)");
  });

  describe("#create", () => {
    const options = {"part":"aasdfasdfasdfadsfadfa","warehouse":"aasdfasdfasdfadsfadfa","quantity":23,"costAmount":23,"reorderingQuantity":23,"reorderingPoint":23};

    beforeEach(async () => {
      memWarehousePartCreated = await thisService.create(options);
    });

    it("should create a new memWarehousePart", () => {
      assert.strictEqual(memWarehousePartCreated.part, options.part);
assert.strictEqual(memWarehousePartCreated.warehouse, options.warehouse);
assert.strictEqual(memWarehousePartCreated.quantity, options.quantity);
assert.strictEqual(memWarehousePartCreated.costAmount, options.costAmount);
assert.strictEqual(memWarehousePartCreated.reorderingQuantity, options.reorderingQuantity);
assert.strictEqual(memWarehousePartCreated.reorderingPoint, options.reorderingPoint);
    });
  });

  describe("#get", () => {
    it("should retrieve a memWarehousePart by ID", async () => {
      const retrieved = await thisService.get(memWarehousePartCreated._id);
      assert.strictEqual(retrieved._id, memWarehousePartCreated._id);
    });
  });

  describe("#update", () => {
    let memWarehousePartUpdated;
    const options = {"part":"345345345345345345345","warehouse":"345345345345345345345","quantity":100,"costAmount":100,"reorderingQuantity":100,"reorderingPoint":100};

    beforeEach(async () => {
      memWarehousePartUpdated = await thisService.update(memWarehousePartCreated._id, options);
    });

    it("should update an existing memWarehousePart ", async () => {
      assert.strictEqual(memWarehousePartUpdated.part, options.part);
assert.strictEqual(memWarehousePartUpdated.warehouse, options.warehouse);
assert.strictEqual(memWarehousePartUpdated.quantity, options.quantity);
assert.strictEqual(memWarehousePartUpdated.costAmount, options.costAmount);
assert.strictEqual(memWarehousePartUpdated.reorderingQuantity, options.reorderingQuantity);
assert.strictEqual(memWarehousePartUpdated.reorderingPoint, options.reorderingPoint);
    });
  });

  describe("#delete", () => {
  let memWarehousePartDeleted;
    beforeEach(async () => {
      memWarehousePartDeleted = await thisService.remove(memWarehousePartCreated._id);
    });

    it("should delete a memWarehousePart", async () => {
      assert.strictEqual(memWarehousePartDeleted._id, memWarehousePartCreated._id);
    });
  });
});