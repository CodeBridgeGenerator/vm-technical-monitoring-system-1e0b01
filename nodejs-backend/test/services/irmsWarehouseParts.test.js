const assert = require("assert");
const app = require("../../src/app");

describe("irmsWarehouseParts service", () => {
  let thisService;
  let irmsWarehousePartCreated;

  beforeEach(async () => {
    thisService = await app.service("irmsWarehouseParts");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (irmsWarehouseParts)");
  });

  describe("#create", () => {
    const options = {"part":"aasdfasdfasdfadsfadfa","warehouse":"aasdfasdfasdfadsfadfa","quantity":23,"costAmount":23,"reorderingQuantity":23,"reorderingPoint":23};

    beforeEach(async () => {
      irmsWarehousePartCreated = await thisService.create(options);
    });

    it("should create a new irmsWarehousePart", () => {
      assert.strictEqual(irmsWarehousePartCreated.part, options.part);
assert.strictEqual(irmsWarehousePartCreated.warehouse, options.warehouse);
assert.strictEqual(irmsWarehousePartCreated.quantity, options.quantity);
assert.strictEqual(irmsWarehousePartCreated.costAmount, options.costAmount);
assert.strictEqual(irmsWarehousePartCreated.reorderingQuantity, options.reorderingQuantity);
assert.strictEqual(irmsWarehousePartCreated.reorderingPoint, options.reorderingPoint);
    });
  });

  describe("#get", () => {
    it("should retrieve a irmsWarehousePart by ID", async () => {
      const retrieved = await thisService.get(irmsWarehousePartCreated._id);
      assert.strictEqual(retrieved._id, irmsWarehousePartCreated._id);
    });
  });

  describe("#update", () => {
    let irmsWarehousePartUpdated;
    const options = {"part":"345345345345345345345","warehouse":"345345345345345345345","quantity":100,"costAmount":100,"reorderingQuantity":100,"reorderingPoint":100};

    beforeEach(async () => {
      irmsWarehousePartUpdated = await thisService.update(irmsWarehousePartCreated._id, options);
    });

    it("should update an existing irmsWarehousePart ", async () => {
      assert.strictEqual(irmsWarehousePartUpdated.part, options.part);
assert.strictEqual(irmsWarehousePartUpdated.warehouse, options.warehouse);
assert.strictEqual(irmsWarehousePartUpdated.quantity, options.quantity);
assert.strictEqual(irmsWarehousePartUpdated.costAmount, options.costAmount);
assert.strictEqual(irmsWarehousePartUpdated.reorderingQuantity, options.reorderingQuantity);
assert.strictEqual(irmsWarehousePartUpdated.reorderingPoint, options.reorderingPoint);
    });
  });

  describe("#delete", () => {
  let irmsWarehousePartDeleted;
    beforeEach(async () => {
      irmsWarehousePartDeleted = await thisService.remove(irmsWarehousePartCreated._id);
    });

    it("should delete a irmsWarehousePart", async () => {
      assert.strictEqual(irmsWarehousePartDeleted._id, irmsWarehousePartCreated._id);
    });
  });
});