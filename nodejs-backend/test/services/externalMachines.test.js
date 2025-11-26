const assert = require("assert");
const app = require("../../src/app");

describe("externalMachines service", () => {
  let thisService;
  let externalMachineCreated;

  beforeEach(async () => {
    thisService = await app.service("externalMachines");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (externalMachines)");
  });

  describe("#create", () => {
    const options = {"ownership":"aasdfasdfasdfadsfadfa","vendingMachineCode":"new value","modelNo":"new value","serialNumber":"new value","vendingMachineType":"aasdfasdfasdfadsfadfa","commissionDate":1764160738223};

    beforeEach(async () => {
      externalMachineCreated = await thisService.create(options);
    });

    it("should create a new externalMachine", () => {
      assert.strictEqual(externalMachineCreated.ownership, options.ownership);
assert.strictEqual(externalMachineCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(externalMachineCreated.modelNo, options.modelNo);
assert.strictEqual(externalMachineCreated.serialNumber, options.serialNumber);
assert.strictEqual(externalMachineCreated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(externalMachineCreated.commissionDate, options.commissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a externalMachine by ID", async () => {
      const retrieved = await thisService.get(externalMachineCreated._id);
      assert.strictEqual(retrieved._id, externalMachineCreated._id);
    });
  });

  describe("#update", () => {
    let externalMachineUpdated;
    const options = {"ownership":"345345345345345345345","vendingMachineCode":"updated value","modelNo":"updated value","serialNumber":"updated value","vendingMachineType":"345345345345345345345","commissionDate":null};

    beforeEach(async () => {
      externalMachineUpdated = await thisService.update(externalMachineCreated._id, options);
    });

    it("should update an existing externalMachine ", async () => {
      assert.strictEqual(externalMachineUpdated.ownership, options.ownership);
assert.strictEqual(externalMachineUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(externalMachineUpdated.modelNo, options.modelNo);
assert.strictEqual(externalMachineUpdated.serialNumber, options.serialNumber);
assert.strictEqual(externalMachineUpdated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(externalMachineUpdated.commissionDate, options.commissionDate);
    });
  });

  describe("#delete", () => {
  let externalMachineDeleted;
    beforeEach(async () => {
      externalMachineDeleted = await thisService.remove(externalMachineCreated._id);
    });

    it("should delete a externalMachine", async () => {
      assert.strictEqual(externalMachineDeleted._id, externalMachineCreated._id);
    });
  });
});