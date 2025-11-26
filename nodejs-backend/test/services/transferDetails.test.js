const assert = require("assert");
const app = require("../../src/app");

describe("transferDetails service", () => {
  let thisService;
  let transferDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("transferDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (transferDetails)");
  });

  describe("#create", () => {
    const options = {"sourceWarehouse":"aasdfasdfasdfadsfadfa","destinationWarehouse":"aasdfasdfasdfadsfadfa","partNumber":"aasdfasdfasdfadsfadfa","quantity":23,"transferDate":1764160736865,"transferStatus":"new value"};

    beforeEach(async () => {
      transferDetailCreated = await thisService.create(options);
    });

    it("should create a new transferDetail", () => {
      assert.strictEqual(transferDetailCreated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(transferDetailCreated.destinationWarehouse, options.destinationWarehouse);
assert.strictEqual(transferDetailCreated.partNumber, options.partNumber);
assert.strictEqual(transferDetailCreated.quantity, options.quantity);
assert.strictEqual(transferDetailCreated.transferDate, options.transferDate);
assert.strictEqual(transferDetailCreated.transferStatus, options.transferStatus);
    });
  });

  describe("#get", () => {
    it("should retrieve a transferDetail by ID", async () => {
      const retrieved = await thisService.get(transferDetailCreated._id);
      assert.strictEqual(retrieved._id, transferDetailCreated._id);
    });
  });

  describe("#update", () => {
    let transferDetailUpdated;
    const options = {"sourceWarehouse":"345345345345345345345","destinationWarehouse":"345345345345345345345","partNumber":"345345345345345345345","quantity":100,"transferDate":null,"transferStatus":"updated value"};

    beforeEach(async () => {
      transferDetailUpdated = await thisService.update(transferDetailCreated._id, options);
    });

    it("should update an existing transferDetail ", async () => {
      assert.strictEqual(transferDetailUpdated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(transferDetailUpdated.destinationWarehouse, options.destinationWarehouse);
assert.strictEqual(transferDetailUpdated.partNumber, options.partNumber);
assert.strictEqual(transferDetailUpdated.quantity, options.quantity);
assert.strictEqual(transferDetailUpdated.transferDate, options.transferDate);
assert.strictEqual(transferDetailUpdated.transferStatus, options.transferStatus);
    });
  });

  describe("#delete", () => {
  let transferDetailDeleted;
    beforeEach(async () => {
      transferDetailDeleted = await thisService.remove(transferDetailCreated._id);
    });

    it("should delete a transferDetail", async () => {
      assert.strictEqual(transferDetailDeleted._id, transferDetailCreated._id);
    });
  });
});