const assert = require("assert");
const app = require("../../src/app");

describe("quotationItems service", () => {
  let thisService;
  let quotationItemCreated;

  beforeEach(async () => {
    thisService = await app.service("quotationItems");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (quotationItems)");
  });

  describe("#create", () => {
    const options = {"quotation":"aasdfasdfasdfadsfadfa","part":"aasdfasdfasdfadsfadfa","quantity":23,"UnitPrice":23};

    beforeEach(async () => {
      quotationItemCreated = await thisService.create(options);
    });

    it("should create a new quotationItem", () => {
      assert.strictEqual(quotationItemCreated.quotation, options.quotation);
assert.strictEqual(quotationItemCreated.part, options.part);
assert.strictEqual(quotationItemCreated.quantity, options.quantity);
assert.strictEqual(quotationItemCreated.UnitPrice, options.UnitPrice);
    });
  });

  describe("#get", () => {
    it("should retrieve a quotationItem by ID", async () => {
      const retrieved = await thisService.get(quotationItemCreated._id);
      assert.strictEqual(retrieved._id, quotationItemCreated._id);
    });
  });

  describe("#update", () => {
    let quotationItemUpdated;
    const options = {"quotation":"345345345345345345345","part":"345345345345345345345","quantity":100,"UnitPrice":100};

    beforeEach(async () => {
      quotationItemUpdated = await thisService.update(quotationItemCreated._id, options);
    });

    it("should update an existing quotationItem ", async () => {
      assert.strictEqual(quotationItemUpdated.quotation, options.quotation);
assert.strictEqual(quotationItemUpdated.part, options.part);
assert.strictEqual(quotationItemUpdated.quantity, options.quantity);
assert.strictEqual(quotationItemUpdated.UnitPrice, options.UnitPrice);
    });
  });

  describe("#delete", () => {
  let quotationItemDeleted;
    beforeEach(async () => {
      quotationItemDeleted = await thisService.remove(quotationItemCreated._id);
    });

    it("should delete a quotationItem", async () => {
      assert.strictEqual(quotationItemDeleted._id, quotationItemCreated._id);
    });
  });
});