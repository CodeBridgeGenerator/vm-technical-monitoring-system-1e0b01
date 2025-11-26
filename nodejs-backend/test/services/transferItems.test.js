const assert = require("assert");
const app = require("../../src/app");

describe("transferItems service", () => {
  let thisService;
  let transferItemCreated;

  beforeEach(async () => {
    thisService = await app.service("transferItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (transferItems)");
  });

  describe("#create", () => {
    const options = {"transferDate":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      transferItemCreated = await thisService.create(options);
    });

    it("should create a new transferItem", () => {
      assert.strictEqual(transferItemCreated.transferDate, options.transferDate);
assert.strictEqual(transferItemCreated.part, options.part);
assert.strictEqual(transferItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a transferItem by ID", async () => {
      const retrieved = await thisService.get(transferItemCreated._id);
      assert.strictEqual(retrieved._id, transferItemCreated._id);
    });
  });

  describe("#update", () => {
    let transferItemUpdated;
    const options = {"transferDate":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      transferItemUpdated = await thisService.update(transferItemCreated._id, options);
    });

    it("should update an existing transferItem ", async () => {
      assert.strictEqual(transferItemUpdated.transferDate, options.transferDate);
assert.strictEqual(transferItemUpdated.part, options.part);
assert.strictEqual(transferItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let transferItemDeleted;
    beforeEach(async () => {
      transferItemDeleted = await thisService.remove(transferItemCreated._id);
    });

    it("should delete a transferItem", async () => {
      assert.strictEqual(transferItemDeleted._id, transferItemCreated._id);
    });
  });
});