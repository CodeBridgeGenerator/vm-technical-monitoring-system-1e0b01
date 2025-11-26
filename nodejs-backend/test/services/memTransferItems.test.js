const assert = require("assert");
const app = require("../../src/app");

describe("memTransferItems service", () => {
  let thisService;
  let memTransferItemCreated;

  beforeEach(async () => {
    thisService = await app.service("memTransferItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memTransferItems)");
  });

  describe("#create", () => {
    const options = {"transferDate":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      memTransferItemCreated = await thisService.create(options);
    });

    it("should create a new memTransferItem", () => {
      assert.strictEqual(memTransferItemCreated.transferDate, options.transferDate);
assert.strictEqual(memTransferItemCreated.part, options.part);
assert.strictEqual(memTransferItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a memTransferItem by ID", async () => {
      const retrieved = await thisService.get(memTransferItemCreated._id);
      assert.strictEqual(retrieved._id, memTransferItemCreated._id);
    });
  });

  describe("#update", () => {
    let memTransferItemUpdated;
    const options = {"transferDate":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      memTransferItemUpdated = await thisService.update(memTransferItemCreated._id, options);
    });

    it("should update an existing memTransferItem ", async () => {
      assert.strictEqual(memTransferItemUpdated.transferDate, options.transferDate);
assert.strictEqual(memTransferItemUpdated.part, options.part);
assert.strictEqual(memTransferItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let memTransferItemDeleted;
    beforeEach(async () => {
      memTransferItemDeleted = await thisService.remove(memTransferItemCreated._id);
    });

    it("should delete a memTransferItem", async () => {
      assert.strictEqual(memTransferItemDeleted._id, memTransferItemCreated._id);
    });
  });
});