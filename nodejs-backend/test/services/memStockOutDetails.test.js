const assert = require("assert");
const app = require("../../src/app");

describe("memStockOutDetails service", () => {
  let thisService;
  let memStockOutDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("memStockOutDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memStockOutDetails)");
  });

  describe("#create", () => {
    const options = {"partName":"aasdfasdfasdfadsfadfa","quantity":23,"stockOutType":"new value","associatedOrderNumber":"new value","conditionOfItems":"new value","stockOutDate":1764160738400};

    beforeEach(async () => {
      memStockOutDetailCreated = await thisService.create(options);
    });

    it("should create a new memStockOutDetail", () => {
      assert.strictEqual(memStockOutDetailCreated.partName, options.partName);
assert.strictEqual(memStockOutDetailCreated.quantity, options.quantity);
assert.strictEqual(memStockOutDetailCreated.stockOutType, options.stockOutType);
assert.strictEqual(memStockOutDetailCreated.associatedOrderNumber, options.associatedOrderNumber);
assert.strictEqual(memStockOutDetailCreated.conditionOfItems, options.conditionOfItems);
assert.strictEqual(memStockOutDetailCreated.stockOutDate, options.stockOutDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a memStockOutDetail by ID", async () => {
      const retrieved = await thisService.get(memStockOutDetailCreated._id);
      assert.strictEqual(retrieved._id, memStockOutDetailCreated._id);
    });
  });

  describe("#update", () => {
    let memStockOutDetailUpdated;
    const options = {"partName":"345345345345345345345","quantity":100,"stockOutType":"updated value","associatedOrderNumber":"updated value","conditionOfItems":"updated value","stockOutDate":null};

    beforeEach(async () => {
      memStockOutDetailUpdated = await thisService.update(memStockOutDetailCreated._id, options);
    });

    it("should update an existing memStockOutDetail ", async () => {
      assert.strictEqual(memStockOutDetailUpdated.partName, options.partName);
assert.strictEqual(memStockOutDetailUpdated.quantity, options.quantity);
assert.strictEqual(memStockOutDetailUpdated.stockOutType, options.stockOutType);
assert.strictEqual(memStockOutDetailUpdated.associatedOrderNumber, options.associatedOrderNumber);
assert.strictEqual(memStockOutDetailUpdated.conditionOfItems, options.conditionOfItems);
assert.strictEqual(memStockOutDetailUpdated.stockOutDate, options.stockOutDate);
    });
  });

  describe("#delete", () => {
  let memStockOutDetailDeleted;
    beforeEach(async () => {
      memStockOutDetailDeleted = await thisService.remove(memStockOutDetailCreated._id);
    });

    it("should delete a memStockOutDetail", async () => {
      assert.strictEqual(memStockOutDetailDeleted._id, memStockOutDetailCreated._id);
    });
  });
});