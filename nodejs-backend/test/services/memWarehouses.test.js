const assert = require("assert");
const app = require("../../src/app");

describe("memWarehouses service", () => {
  let thisService;
  let memWarehouseCreated;

  beforeEach(async () => {
    thisService = await app.service("memWarehouses");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memWarehouses)");
  });

  describe("#create", () => {
    const options = {"name":"new value","locataion":"new value","ownership":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      memWarehouseCreated = await thisService.create(options);
    });

    it("should create a new memWarehouse", () => {
      assert.strictEqual(memWarehouseCreated.name, options.name);
assert.strictEqual(memWarehouseCreated.locataion, options.locataion);
assert.strictEqual(memWarehouseCreated.ownership, options.ownership);
    });
  });

  describe("#get", () => {
    it("should retrieve a memWarehouse by ID", async () => {
      const retrieved = await thisService.get(memWarehouseCreated._id);
      assert.strictEqual(retrieved._id, memWarehouseCreated._id);
    });
  });

  describe("#update", () => {
    let memWarehouseUpdated;
    const options = {"name":"updated value","locataion":"updated value","ownership":"345345345345345345345"};

    beforeEach(async () => {
      memWarehouseUpdated = await thisService.update(memWarehouseCreated._id, options);
    });

    it("should update an existing memWarehouse ", async () => {
      assert.strictEqual(memWarehouseUpdated.name, options.name);
assert.strictEqual(memWarehouseUpdated.locataion, options.locataion);
assert.strictEqual(memWarehouseUpdated.ownership, options.ownership);
    });
  });

  describe("#delete", () => {
  let memWarehouseDeleted;
    beforeEach(async () => {
      memWarehouseDeleted = await thisService.remove(memWarehouseCreated._id);
    });

    it("should delete a memWarehouse", async () => {
      assert.strictEqual(memWarehouseDeleted._id, memWarehouseCreated._id);
    });
  });
});