const assert = require("assert");
const app = require("../../src/app");

describe("quotationDeliveryDetails service", () => {
  let thisService;
  let quotationDeliveryDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("quotationDeliveryDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (quotationDeliveryDetails)");
  });

  describe("#create", () => {
    const options = {"quotationIndex":"aasdfasdfasdfadsfadfa","description":"new value"};

    beforeEach(async () => {
      quotationDeliveryDetailCreated = await thisService.create(options);
    });

    it("should create a new quotationDeliveryDetail", () => {
      assert.strictEqual(quotationDeliveryDetailCreated.quotationIndex, options.quotationIndex);
assert.strictEqual(quotationDeliveryDetailCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a quotationDeliveryDetail by ID", async () => {
      const retrieved = await thisService.get(quotationDeliveryDetailCreated._id);
      assert.strictEqual(retrieved._id, quotationDeliveryDetailCreated._id);
    });
  });

  describe("#update", () => {
    let quotationDeliveryDetailUpdated;
    const options = {"quotationIndex":"345345345345345345345","description":"updated value"};

    beforeEach(async () => {
      quotationDeliveryDetailUpdated = await thisService.update(quotationDeliveryDetailCreated._id, options);
    });

    it("should update an existing quotationDeliveryDetail ", async () => {
      assert.strictEqual(quotationDeliveryDetailUpdated.quotationIndex, options.quotationIndex);
assert.strictEqual(quotationDeliveryDetailUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let quotationDeliveryDetailDeleted;
    beforeEach(async () => {
      quotationDeliveryDetailDeleted = await thisService.remove(quotationDeliveryDetailCreated._id);
    });

    it("should delete a quotationDeliveryDetail", async () => {
      assert.strictEqual(quotationDeliveryDetailDeleted._id, quotationDeliveryDetailCreated._id);
    });
  });
});