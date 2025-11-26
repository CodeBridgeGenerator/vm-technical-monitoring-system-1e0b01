const assert = require("assert");
const app = require("../../src/app");

describe("memTransferDetails service", () => {
  let thisService;
  let memTransferDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("memTransferDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memTransferDetails)");
  });

  describe("#create", () => {
    const options = {"sourceWarehouse":"aasdfasdfasdfadsfadfa","destinationWarehouse":"aasdfasdfasdfadsfadfa","transferDate":1764160738439,"transferStatus":"new value","deliveryAddress":"new value","transferDocuments":"new value"};

    beforeEach(async () => {
      memTransferDetailCreated = await thisService.create(options);
    });

    it("should create a new memTransferDetail", () => {
      assert.strictEqual(memTransferDetailCreated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(memTransferDetailCreated.destinationWarehouse, options.destinationWarehouse);
assert.strictEqual(memTransferDetailCreated.transferDate, options.transferDate);
assert.strictEqual(memTransferDetailCreated.transferStatus, options.transferStatus);
assert.strictEqual(memTransferDetailCreated.deliveryAddress, options.deliveryAddress);
assert.strictEqual(memTransferDetailCreated.transferDocuments, options.transferDocuments);
    });
  });

  describe("#get", () => {
    it("should retrieve a memTransferDetail by ID", async () => {
      const retrieved = await thisService.get(memTransferDetailCreated._id);
      assert.strictEqual(retrieved._id, memTransferDetailCreated._id);
    });
  });

  describe("#update", () => {
    let memTransferDetailUpdated;
    const options = {"sourceWarehouse":"345345345345345345345","destinationWarehouse":"345345345345345345345","transferDate":null,"transferStatus":"updated value","deliveryAddress":"updated value","transferDocuments":"updated value"};

    beforeEach(async () => {
      memTransferDetailUpdated = await thisService.update(memTransferDetailCreated._id, options);
    });

    it("should update an existing memTransferDetail ", async () => {
      assert.strictEqual(memTransferDetailUpdated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(memTransferDetailUpdated.destinationWarehouse, options.destinationWarehouse);
assert.strictEqual(memTransferDetailUpdated.transferDate, options.transferDate);
assert.strictEqual(memTransferDetailUpdated.transferStatus, options.transferStatus);
assert.strictEqual(memTransferDetailUpdated.deliveryAddress, options.deliveryAddress);
assert.strictEqual(memTransferDetailUpdated.transferDocuments, options.transferDocuments);
    });
  });

  describe("#delete", () => {
  let memTransferDetailDeleted;
    beforeEach(async () => {
      memTransferDetailDeleted = await thisService.remove(memTransferDetailCreated._id);
    });

    it("should delete a memTransferDetail", async () => {
      assert.strictEqual(memTransferDetailDeleted._id, memTransferDetailCreated._id);
    });
  });
});