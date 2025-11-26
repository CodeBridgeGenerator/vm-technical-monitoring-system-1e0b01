const assert = require("assert");
const app = require("../../src/app");

describe("irmsMachines service", () => {
  let thisService;
  let irmsMachineCreated;

  beforeEach(async () => {
    thisService = await app.service("irmsMachines");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (irmsMachines)");
  });

  describe("#create", () => {
    const options = {"ownership":"aasdfasdfasdfadsfadfa","vendingMachineCode":"new value","modelNo":"new value","serialNumber":"new value","vendingMachineType":"aasdfasdfasdfadsfadfa","commissionDate":1764160738484};

    beforeEach(async () => {
      irmsMachineCreated = await thisService.create(options);
    });

    it("should create a new irmsMachine", () => {
      assert.strictEqual(irmsMachineCreated.ownership, options.ownership);
assert.strictEqual(irmsMachineCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(irmsMachineCreated.modelNo, options.modelNo);
assert.strictEqual(irmsMachineCreated.serialNumber, options.serialNumber);
assert.strictEqual(irmsMachineCreated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(irmsMachineCreated.commissionDate, options.commissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a irmsMachine by ID", async () => {
      const retrieved = await thisService.get(irmsMachineCreated._id);
      assert.strictEqual(retrieved._id, irmsMachineCreated._id);
    });
  });

  describe("#update", () => {
    let irmsMachineUpdated;
    const options = {"ownership":"345345345345345345345","vendingMachineCode":"updated value","modelNo":"updated value","serialNumber":"updated value","vendingMachineType":"345345345345345345345","commissionDate":null};

    beforeEach(async () => {
      irmsMachineUpdated = await thisService.update(irmsMachineCreated._id, options);
    });

    it("should update an existing irmsMachine ", async () => {
      assert.strictEqual(irmsMachineUpdated.ownership, options.ownership);
assert.strictEqual(irmsMachineUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(irmsMachineUpdated.modelNo, options.modelNo);
assert.strictEqual(irmsMachineUpdated.serialNumber, options.serialNumber);
assert.strictEqual(irmsMachineUpdated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(irmsMachineUpdated.commissionDate, options.commissionDate);
    });
  });

  describe("#delete", () => {
  let irmsMachineDeleted;
    beforeEach(async () => {
      irmsMachineDeleted = await thisService.remove(irmsMachineCreated._id);
    });

    it("should delete a irmsMachine", async () => {
      assert.strictEqual(irmsMachineDeleted._id, irmsMachineCreated._id);
    });
  });
});