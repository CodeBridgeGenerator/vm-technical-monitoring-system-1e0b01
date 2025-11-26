const assert = require("assert");
const app = require("../../src/app");

describe("incomingUsedPartsQuotations service", () => {
  let thisService;
  let incomingUsedPartsQuotationCreated;

  beforeEach(async () => {
    thisService = await app.service("incomingUsedPartsQuotations");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (incomingUsedPartsQuotations)");
  });

  describe("#create", () => {
    const options = {"quotation":"aasdfasdfasdfadsfadfa","incomingMachineTicket":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      incomingUsedPartsQuotationCreated = await thisService.create(options);
    });

    it("should create a new incomingUsedPartsQuotation", () => {
      assert.strictEqual(incomingUsedPartsQuotationCreated.quotation, options.quotation);
assert.strictEqual(incomingUsedPartsQuotationCreated.incomingMachineTicket, options.incomingMachineTicket);
    });
  });

  describe("#get", () => {
    it("should retrieve a incomingUsedPartsQuotation by ID", async () => {
      const retrieved = await thisService.get(incomingUsedPartsQuotationCreated._id);
      assert.strictEqual(retrieved._id, incomingUsedPartsQuotationCreated._id);
    });
  });

  describe("#update", () => {
    let incomingUsedPartsQuotationUpdated;
    const options = {"quotation":"345345345345345345345","incomingMachineTicket":"345345345345345345345"};

    beforeEach(async () => {
      incomingUsedPartsQuotationUpdated = await thisService.update(incomingUsedPartsQuotationCreated._id, options);
    });

    it("should update an existing incomingUsedPartsQuotation ", async () => {
      assert.strictEqual(incomingUsedPartsQuotationUpdated.quotation, options.quotation);
assert.strictEqual(incomingUsedPartsQuotationUpdated.incomingMachineTicket, options.incomingMachineTicket);
    });
  });

  describe("#delete", () => {
  let incomingUsedPartsQuotationDeleted;
    beforeEach(async () => {
      incomingUsedPartsQuotationDeleted = await thisService.remove(incomingUsedPartsQuotationCreated._id);
    });

    it("should delete a incomingUsedPartsQuotation", async () => {
      assert.strictEqual(incomingUsedPartsQuotationDeleted._id, incomingUsedPartsQuotationCreated._id);
    });
  });
});