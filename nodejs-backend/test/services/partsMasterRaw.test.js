const assert = require("assert");
const app = require("../../src/app");

describe("partsMasterRaw service", () => {
  let thisService;
  let partsMasterRawCreated;

  beforeEach(async () => {
    thisService = await app.service("partsMasterRaw");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (partsMasterRaw)");
  });

  describe("#create", () => {
    const options = {"serialNo":"new value","itemNo":"new value","description":"new value","quantity":"new value","costAmount":"new value"};

    beforeEach(async () => {
      partsMasterRawCreated = await thisService.create(options);
    });

    it("should create a new partsMasterRaw", () => {
      assert.strictEqual(partsMasterRawCreated.serialNo, options.serialNo);
assert.strictEqual(partsMasterRawCreated.itemNo, options.itemNo);
assert.strictEqual(partsMasterRawCreated.description, options.description);
assert.strictEqual(partsMasterRawCreated.quantity, options.quantity);
assert.strictEqual(partsMasterRawCreated.costAmount, options.costAmount);
    });
  });

  describe("#get", () => {
    it("should retrieve a partsMasterRaw by ID", async () => {
      const retrieved = await thisService.get(partsMasterRawCreated._id);
      assert.strictEqual(retrieved._id, partsMasterRawCreated._id);
    });
  });

  describe("#update", () => {
    let partsMasterRawUpdated;
    const options = {"serialNo":"updated value","itemNo":"updated value","description":"updated value","quantity":"updated value","costAmount":"updated value"};

    beforeEach(async () => {
      partsMasterRawUpdated = await thisService.update(partsMasterRawCreated._id, options);
    });

    it("should update an existing partsMasterRaw ", async () => {
      assert.strictEqual(partsMasterRawUpdated.serialNo, options.serialNo);
assert.strictEqual(partsMasterRawUpdated.itemNo, options.itemNo);
assert.strictEqual(partsMasterRawUpdated.description, options.description);
assert.strictEqual(partsMasterRawUpdated.quantity, options.quantity);
assert.strictEqual(partsMasterRawUpdated.costAmount, options.costAmount);
    });
  });

  describe("#delete", () => {
  let partsMasterRawDeleted;
    beforeEach(async () => {
      partsMasterRawDeleted = await thisService.remove(partsMasterRawCreated._id);
    });

    it("should delete a partsMasterRaw", async () => {
      assert.strictEqual(partsMasterRawDeleted._id, partsMasterRawCreated._id);
    });
  });
});