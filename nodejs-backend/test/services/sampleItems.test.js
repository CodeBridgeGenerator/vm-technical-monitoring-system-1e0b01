const assert = require("assert");
const app = require("../../src/app");

describe("sampleItems service", () => {
  let thisService;
  let sampleItemCreated;

  beforeEach(async () => {
    thisService = await app.service("sampleItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (sampleItems)");
  });

  describe("#create", () => {
    const options = {"associatedNo":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23};

    beforeEach(async () => {
      sampleItemCreated = await thisService.create(options);
    });

    it("should create a new sampleItem", () => {
      assert.strictEqual(sampleItemCreated.associatedNo, options.associatedNo);
assert.strictEqual(sampleItemCreated.part, options.part);
assert.strictEqual(sampleItemCreated.quantity, options.quantity);
    });
  });

  describe("#get", () => {
    it("should retrieve a sampleItem by ID", async () => {
      const retrieved = await thisService.get(sampleItemCreated._id);
      assert.strictEqual(retrieved._id, sampleItemCreated._id);
    });
  });

  describe("#update", () => {
    let sampleItemUpdated;
    const options = {"associatedNo":"345345345345345345345","part":"345345345345345345345","quantity":100};

    beforeEach(async () => {
      sampleItemUpdated = await thisService.update(sampleItemCreated._id, options);
    });

    it("should update an existing sampleItem ", async () => {
      assert.strictEqual(sampleItemUpdated.associatedNo, options.associatedNo);
assert.strictEqual(sampleItemUpdated.part, options.part);
assert.strictEqual(sampleItemUpdated.quantity, options.quantity);
    });
  });

  describe("#delete", () => {
  let sampleItemDeleted;
    beforeEach(async () => {
      sampleItemDeleted = await thisService.remove(sampleItemCreated._id);
    });

    it("should delete a sampleItem", async () => {
      assert.strictEqual(sampleItemDeleted._id, sampleItemCreated._id);
    });
  });
});