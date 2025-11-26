const assert = require("assert");
const app = require("../../src/app");

describe("stockOutDetails service", () => {
  let thisService;
  let stockOutDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("stockOutDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (stockOutDetails)");
  });

  describe("#create", () => {
    const options = {"partName":"aasdfasdfasdfadsfadfa","stockOutType":"new value","associatedOrderNumber":"new value","conditionOfItems":"new value"};

    beforeEach(async () => {
      stockOutDetailCreated = await thisService.create(options);
    });

    it("should create a new stockOutDetail", () => {
      assert.strictEqual(stockOutDetailCreated.partName, options.partName);
assert.strictEqual(stockOutDetailCreated.stockOutType, options.stockOutType);
assert.strictEqual(stockOutDetailCreated.associatedOrderNumber, options.associatedOrderNumber);
assert.strictEqual(stockOutDetailCreated.conditionOfItems, options.conditionOfItems);
    });
  });

  describe("#get", () => {
    it("should retrieve a stockOutDetail by ID", async () => {
      const retrieved = await thisService.get(stockOutDetailCreated._id);
      assert.strictEqual(retrieved._id, stockOutDetailCreated._id);
    });
  });

  describe("#update", () => {
    let stockOutDetailUpdated;
    const options = {"partName":"345345345345345345345","stockOutType":"updated value","associatedOrderNumber":"updated value","conditionOfItems":"updated value"};

    beforeEach(async () => {
      stockOutDetailUpdated = await thisService.update(stockOutDetailCreated._id, options);
    });

    it("should update an existing stockOutDetail ", async () => {
      assert.strictEqual(stockOutDetailUpdated.partName, options.partName);
assert.strictEqual(stockOutDetailUpdated.stockOutType, options.stockOutType);
assert.strictEqual(stockOutDetailUpdated.associatedOrderNumber, options.associatedOrderNumber);
assert.strictEqual(stockOutDetailUpdated.conditionOfItems, options.conditionOfItems);
    });
  });

  describe("#delete", () => {
  let stockOutDetailDeleted;
    beforeEach(async () => {
      stockOutDetailDeleted = await thisService.remove(stockOutDetailCreated._id);
    });

    it("should delete a stockOutDetail", async () => {
      assert.strictEqual(stockOutDetailDeleted._id, stockOutDetailCreated._id);
    });
  });
});