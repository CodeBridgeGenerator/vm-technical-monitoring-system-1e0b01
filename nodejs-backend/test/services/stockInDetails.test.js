const assert = require("assert");
const app = require("../../src/app");

describe("stockInDetails service", () => {
  let thisService;
  let stockInDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("stockInDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (stockInDetails)");
  });

  describe("#create", () => {
    const options = {"model":"new value","serialNo":"new value","partNo":"new value","pricing":23,"quantity":23,"purchaseDate":1764160736689,"partDescription":"new value","poNumber":"new value","doNumber":"new value","category":"new value","unitOfMeasurement":"new value","conditionOfTerms":"new value","warehouse":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      stockInDetailCreated = await thisService.create(options);
    });

    it("should create a new stockInDetail", () => {
      assert.strictEqual(stockInDetailCreated.model, options.model);
assert.strictEqual(stockInDetailCreated.serialNo, options.serialNo);
assert.strictEqual(stockInDetailCreated.partNo, options.partNo);
assert.strictEqual(stockInDetailCreated.pricing, options.pricing);
assert.strictEqual(stockInDetailCreated.quantity, options.quantity);
assert.strictEqual(stockInDetailCreated.purchaseDate, options.purchaseDate);
assert.strictEqual(stockInDetailCreated.partDescription, options.partDescription);
assert.strictEqual(stockInDetailCreated.poNumber, options.poNumber);
assert.strictEqual(stockInDetailCreated.doNumber, options.doNumber);
assert.strictEqual(stockInDetailCreated.category, options.category);
assert.strictEqual(stockInDetailCreated.unitOfMeasurement, options.unitOfMeasurement);
assert.strictEqual(stockInDetailCreated.conditionOfTerms, options.conditionOfTerms);
assert.strictEqual(stockInDetailCreated.warehouse, options.warehouse);
    });
  });

  describe("#get", () => {
    it("should retrieve a stockInDetail by ID", async () => {
      const retrieved = await thisService.get(stockInDetailCreated._id);
      assert.strictEqual(retrieved._id, stockInDetailCreated._id);
    });
  });

  describe("#update", () => {
    let stockInDetailUpdated;
    const options = {"model":"updated value","serialNo":"updated value","partNo":"updated value","pricing":100,"quantity":100,"purchaseDate":null,"partDescription":"updated value","poNumber":"updated value","doNumber":"updated value","category":"updated value","unitOfMeasurement":"updated value","conditionOfTerms":"updated value","warehouse":"345345345345345345345"};

    beforeEach(async () => {
      stockInDetailUpdated = await thisService.update(stockInDetailCreated._id, options);
    });

    it("should update an existing stockInDetail ", async () => {
      assert.strictEqual(stockInDetailUpdated.model, options.model);
assert.strictEqual(stockInDetailUpdated.serialNo, options.serialNo);
assert.strictEqual(stockInDetailUpdated.partNo, options.partNo);
assert.strictEqual(stockInDetailUpdated.pricing, options.pricing);
assert.strictEqual(stockInDetailUpdated.quantity, options.quantity);
assert.strictEqual(stockInDetailUpdated.purchaseDate, options.purchaseDate);
assert.strictEqual(stockInDetailUpdated.partDescription, options.partDescription);
assert.strictEqual(stockInDetailUpdated.poNumber, options.poNumber);
assert.strictEqual(stockInDetailUpdated.doNumber, options.doNumber);
assert.strictEqual(stockInDetailUpdated.category, options.category);
assert.strictEqual(stockInDetailUpdated.unitOfMeasurement, options.unitOfMeasurement);
assert.strictEqual(stockInDetailUpdated.conditionOfTerms, options.conditionOfTerms);
assert.strictEqual(stockInDetailUpdated.warehouse, options.warehouse);
    });
  });

  describe("#delete", () => {
  let stockInDetailDeleted;
    beforeEach(async () => {
      stockInDetailDeleted = await thisService.remove(stockInDetailCreated._id);
    });

    it("should delete a stockInDetail", async () => {
      assert.strictEqual(stockInDetailDeleted._id, stockInDetailCreated._id);
    });
  });
});