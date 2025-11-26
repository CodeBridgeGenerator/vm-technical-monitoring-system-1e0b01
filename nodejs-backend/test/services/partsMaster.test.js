const assert = require("assert");
const app = require("../../src/app");

describe("partsMaster service", () => {
  let thisService;
  let partsMasterCreated;

  beforeEach(async () => {
    thisService = await app.service("partsMaster");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (partsMaster)");
  });

  describe("#create", () => {
    const options = {"serialNo":"new value","itemNo":"new value","description":"new value","quantity":23,"costAmount":23};

    beforeEach(async () => {
      partsMasterCreated = await thisService.create(options);
    });

    it("should create a new partsMaster", () => {
      assert.strictEqual(partsMasterCreated.serialNo, options.serialNo);
assert.strictEqual(partsMasterCreated.itemNo, options.itemNo);
assert.strictEqual(partsMasterCreated.description, options.description);
assert.strictEqual(partsMasterCreated.quantity, options.quantity);
assert.strictEqual(partsMasterCreated.costAmount, options.costAmount);
    });
  });

  describe("#get", () => {
    it("should retrieve a partsMaster by ID", async () => {
      const retrieved = await thisService.get(partsMasterCreated._id);
      assert.strictEqual(retrieved._id, partsMasterCreated._id);
    });
  });

  describe("#update", () => {
    let partsMasterUpdated;
    const options = {"serialNo":"updated value","itemNo":"updated value","description":"updated value","quantity":100,"costAmount":100};

    beforeEach(async () => {
      partsMasterUpdated = await thisService.update(partsMasterCreated._id, options);
    });

    it("should update an existing partsMaster ", async () => {
      assert.strictEqual(partsMasterUpdated.serialNo, options.serialNo);
assert.strictEqual(partsMasterUpdated.itemNo, options.itemNo);
assert.strictEqual(partsMasterUpdated.description, options.description);
assert.strictEqual(partsMasterUpdated.quantity, options.quantity);
assert.strictEqual(partsMasterUpdated.costAmount, options.costAmount);
    });
  });

  describe("#delete", () => {
  let partsMasterDeleted;
    beforeEach(async () => {
      partsMasterDeleted = await thisService.remove(partsMasterCreated._id);
    });

    it("should delete a partsMaster", async () => {
      assert.strictEqual(partsMasterDeleted._id, partsMasterCreated._id);
    });
  });
});