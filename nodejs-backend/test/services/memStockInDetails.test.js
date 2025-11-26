const assert = require("assert");
const app = require("../../src/app");

describe("memStockInDetails service", () => {
  let thisService;
  let memStockInDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("memStockInDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memStockInDetails)");
  });

  describe("#create", () => {
    const options = {"part":"aasdfasdfasdfadsfadfa","pricing":23,"quantity":23,"purchaseDate":1764160738309,"partDescription":"new value","poNumber":"new value","doNumber":"new value","category":"new value","unitOfMeasurement":"new value","conditionOfTerms":"new value","warehouse":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      memStockInDetailCreated = await thisService.create(options);
    });

    it("should create a new memStockInDetail", () => {
      assert.strictEqual(memStockInDetailCreated.part, options.part);
assert.strictEqual(memStockInDetailCreated.pricing, options.pricing);
assert.strictEqual(memStockInDetailCreated.quantity, options.quantity);
assert.strictEqual(memStockInDetailCreated.purchaseDate, options.purchaseDate);
assert.strictEqual(memStockInDetailCreated.partDescription, options.partDescription);
assert.strictEqual(memStockInDetailCreated.poNumber, options.poNumber);
assert.strictEqual(memStockInDetailCreated.doNumber, options.doNumber);
assert.strictEqual(memStockInDetailCreated.category, options.category);
assert.strictEqual(memStockInDetailCreated.unitOfMeasurement, options.unitOfMeasurement);
assert.strictEqual(memStockInDetailCreated.conditionOfTerms, options.conditionOfTerms);
assert.strictEqual(memStockInDetailCreated.warehouse, options.warehouse);
    });
  });

  describe("#get", () => {
    it("should retrieve a memStockInDetail by ID", async () => {
      const retrieved = await thisService.get(memStockInDetailCreated._id);
      assert.strictEqual(retrieved._id, memStockInDetailCreated._id);
    });
  });

  describe("#update", () => {
    let memStockInDetailUpdated;
    const options = {"part":"345345345345345345345","pricing":100,"quantity":100,"purchaseDate":null,"partDescription":"updated value","poNumber":"updated value","doNumber":"updated value","category":"updated value","unitOfMeasurement":"updated value","conditionOfTerms":"updated value","warehouse":"345345345345345345345"};

    beforeEach(async () => {
      memStockInDetailUpdated = await thisService.update(memStockInDetailCreated._id, options);
    });

    it("should update an existing memStockInDetail ", async () => {
      assert.strictEqual(memStockInDetailUpdated.part, options.part);
assert.strictEqual(memStockInDetailUpdated.pricing, options.pricing);
assert.strictEqual(memStockInDetailUpdated.quantity, options.quantity);
assert.strictEqual(memStockInDetailUpdated.purchaseDate, options.purchaseDate);
assert.strictEqual(memStockInDetailUpdated.partDescription, options.partDescription);
assert.strictEqual(memStockInDetailUpdated.poNumber, options.poNumber);
assert.strictEqual(memStockInDetailUpdated.doNumber, options.doNumber);
assert.strictEqual(memStockInDetailUpdated.category, options.category);
assert.strictEqual(memStockInDetailUpdated.unitOfMeasurement, options.unitOfMeasurement);
assert.strictEqual(memStockInDetailUpdated.conditionOfTerms, options.conditionOfTerms);
assert.strictEqual(memStockInDetailUpdated.warehouse, options.warehouse);
    });
  });

  describe("#delete", () => {
  let memStockInDetailDeleted;
    beforeEach(async () => {
      memStockInDetailDeleted = await thisService.remove(memStockInDetailCreated._id);
    });

    it("should delete a memStockInDetail", async () => {
      assert.strictEqual(memStockInDetailDeleted._id, memStockInDetailCreated._id);
    });
  });
});