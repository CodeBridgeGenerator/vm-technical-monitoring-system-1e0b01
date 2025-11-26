const assert = require("assert");
const app = require("../../src/app");

describe("disposalItems service", () => {
  let thisService;
  let disposalItemCreated;

  beforeEach(async () => {
    thisService = await app.service("disposalItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (disposalItems)");
  });

  describe("#create", () => {
    const options = {"associatedNo":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      disposalItemCreated = await thisService.create(options);
    });

    it("should create a new disposalItem", () => {
      assert.strictEqual(disposalItemCreated.associatedNo, options.associatedNo);
assert.strictEqual(disposalItemCreated.part, options.part);
assert.strictEqual(disposalItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a disposalItem by ID", async () => {
      const retrieved = await thisService.get(disposalItemCreated._id);
      assert.strictEqual(retrieved._id, disposalItemCreated._id);
    });
  });

  describe("#update", () => {
    let disposalItemUpdated;
    const options = {"associatedNo":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      disposalItemUpdated = await thisService.update(disposalItemCreated._id, options);
    });

    it("should update an existing disposalItem ", async () => {
      assert.strictEqual(disposalItemUpdated.associatedNo, options.associatedNo);
assert.strictEqual(disposalItemUpdated.part, options.part);
assert.strictEqual(disposalItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let disposalItemDeleted;
    beforeEach(async () => {
      disposalItemDeleted = await thisService.remove(disposalItemCreated._id);
    });

    it("should delete a disposalItem", async () => {
      assert.strictEqual(disposalItemDeleted._id, disposalItemCreated._id);
    });
  });
});