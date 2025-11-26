const assert = require("assert");
const app = require("../../src/app");

describe("irmsQuotations service", () => {
  let thisService;
  let irmsQuotationCreated;

  beforeEach(async () => {
    thisService = await app.service("irmsQuotations");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (irmsQuotations)");
  });

  describe("#create", () => {
    const options = {"salesOrder":"aasdfasdfasdfadsfadfa","validDate":1764160737075,"quotationIndex":"new value"};

    beforeEach(async () => {
      irmsQuotationCreated = await thisService.create(options);
    });

    it("should create a new irmsQuotation", () => {
      assert.strictEqual(irmsQuotationCreated.salesOrder, options.salesOrder);
assert.strictEqual(irmsQuotationCreated.validDate, options.validDate);
assert.strictEqual(irmsQuotationCreated.quotationIndex, options.quotationIndex);
    });
  });

  describe("#get", () => {
    it("should retrieve a irmsQuotation by ID", async () => {
      const retrieved = await thisService.get(irmsQuotationCreated._id);
      assert.strictEqual(retrieved._id, irmsQuotationCreated._id);
    });
  });

  describe("#update", () => {
    let irmsQuotationUpdated;
    const options = {"salesOrder":"345345345345345345345","validDate":null,"quotationIndex":"updated value"};

    beforeEach(async () => {
      irmsQuotationUpdated = await thisService.update(irmsQuotationCreated._id, options);
    });

    it("should update an existing irmsQuotation ", async () => {
      assert.strictEqual(irmsQuotationUpdated.salesOrder, options.salesOrder);
assert.strictEqual(irmsQuotationUpdated.validDate, options.validDate);
assert.strictEqual(irmsQuotationUpdated.quotationIndex, options.quotationIndex);
    });
  });

  describe("#delete", () => {
  let irmsQuotationDeleted;
    beforeEach(async () => {
      irmsQuotationDeleted = await thisService.remove(irmsQuotationCreated._id);
    });

    it("should delete a irmsQuotation", async () => {
      assert.strictEqual(irmsQuotationDeleted._id, irmsQuotationCreated._id);
    });
  });
});