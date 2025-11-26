const assert = require("assert");
const app = require("../../src/app");

describe("machineMaster service", () => {
  let thisService;
  let machineMasterCreated;

  beforeEach(async () => {
    thisService = await app.service("machineMaster");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (machineMaster)");
  });

  describe("#create", () => {
    const options = {"ownership":"aasdfasdfasdfadsfadfa","vendingMachineCode":"new value","modelNo":"new value","serialNumber":23,"vendingMachineType":"aasdfasdfasdfadsfadfa","comissionDate":1764160735434};

    beforeEach(async () => {
      machineMasterCreated = await thisService.create(options);
    });

    it("should create a new machineMaster", () => {
      assert.strictEqual(machineMasterCreated.ownership, options.ownership);
assert.strictEqual(machineMasterCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(machineMasterCreated.modelNo, options.modelNo);
assert.strictEqual(machineMasterCreated.serialNumber, options.serialNumber);
assert.strictEqual(machineMasterCreated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(machineMasterCreated.comissionDate, options.comissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a machineMaster by ID", async () => {
      const retrieved = await thisService.get(machineMasterCreated._id);
      assert.strictEqual(retrieved._id, machineMasterCreated._id);
    });
  });

  describe("#update", () => {
    let machineMasterUpdated;
    const options = {"ownership":"345345345345345345345","vendingMachineCode":"updated value","modelNo":"updated value","serialNumber":100,"vendingMachineType":"345345345345345345345","comissionDate":null};

    beforeEach(async () => {
      machineMasterUpdated = await thisService.update(machineMasterCreated._id, options);
    });

    it("should update an existing machineMaster ", async () => {
      assert.strictEqual(machineMasterUpdated.ownership, options.ownership);
assert.strictEqual(machineMasterUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(machineMasterUpdated.modelNo, options.modelNo);
assert.strictEqual(machineMasterUpdated.serialNumber, options.serialNumber);
assert.strictEqual(machineMasterUpdated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(machineMasterUpdated.comissionDate, options.comissionDate);
    });
  });

  describe("#delete", () => {
  let machineMasterDeleted;
    beforeEach(async () => {
      machineMasterDeleted = await thisService.remove(machineMasterCreated._id);
    });

    it("should delete a machineMaster", async () => {
      assert.strictEqual(machineMasterDeleted._id, machineMasterCreated._id);
    });
  });
});