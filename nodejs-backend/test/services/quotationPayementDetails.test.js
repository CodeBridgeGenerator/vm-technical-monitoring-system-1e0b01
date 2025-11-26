const assert = require("assert");
const app = require("../../src/app");

describe("quotationPayementDetails service", () => {
  let thisService;
  let quotationPayementDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("quotationPayementDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (quotationPayementDetails)");
  });

  describe("#create", () => {
    const options = {"quotationIndex":"aasdfasdfasdfadsfadfa","description":"new value"};

    beforeEach(async () => {
      quotationPayementDetailCreated = await thisService.create(options);
    });

    it("should create a new quotationPayementDetail", () => {
      assert.strictEqual(quotationPayementDetailCreated.quotationIndex, options.quotationIndex);
assert.strictEqual(quotationPayementDetailCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a quotationPayementDetail by ID", async () => {
      const retrieved = await thisService.get(quotationPayementDetailCreated._id);
      assert.strictEqual(retrieved._id, quotationPayementDetailCreated._id);
    });
  });

  describe("#update", () => {
    let quotationPayementDetailUpdated;
    const options = {"quotationIndex":"345345345345345345345","description":"updated value"};

    beforeEach(async () => {
      quotationPayementDetailUpdated = await thisService.update(quotationPayementDetailCreated._id, options);
    });

    it("should update an existing quotationPayementDetail ", async () => {
      assert.strictEqual(quotationPayementDetailUpdated.quotationIndex, options.quotationIndex);
assert.strictEqual(quotationPayementDetailUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let quotationPayementDetailDeleted;
    beforeEach(async () => {
      quotationPayementDetailDeleted = await thisService.remove(quotationPayementDetailCreated._id);
    });

    it("should delete a quotationPayementDetail", async () => {
      assert.strictEqual(quotationPayementDetailDeleted._id, quotationPayementDetailCreated._id);
    });
  });
});