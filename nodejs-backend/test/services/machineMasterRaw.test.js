const assert = require("assert");
const app = require("../../src/app");

describe("machineMasterRaw service", () => {
  let thisService;
  let machineMasterRawCreated;

  beforeEach(async () => {
    thisService = await app.service("machineMasterRaw");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (machineMasterRaw)");
  });

  describe("#create", () => {
    const options = {"ownership":"new value","vendingMachineCode":"new value","modelNo":"new value","serialNo":"new value","commissionDate":"new value"};

    beforeEach(async () => {
      machineMasterRawCreated = await thisService.create(options);
    });

    it("should create a new machineMasterRaw", () => {
      assert.strictEqual(machineMasterRawCreated.ownership, options.ownership);
assert.strictEqual(machineMasterRawCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(machineMasterRawCreated.modelNo, options.modelNo);
assert.strictEqual(machineMasterRawCreated.serialNo, options.serialNo);
assert.strictEqual(machineMasterRawCreated.commissionDate, options.commissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a machineMasterRaw by ID", async () => {
      const retrieved = await thisService.get(machineMasterRawCreated._id);
      assert.strictEqual(retrieved._id, machineMasterRawCreated._id);
    });
  });

  describe("#update", () => {
    let machineMasterRawUpdated;
    const options = {"ownership":"updated value","vendingMachineCode":"updated value","modelNo":"updated value","serialNo":"updated value","commissionDate":"updated value"};

    beforeEach(async () => {
      machineMasterRawUpdated = await thisService.update(machineMasterRawCreated._id, options);
    });

    it("should update an existing machineMasterRaw ", async () => {
      assert.strictEqual(machineMasterRawUpdated.ownership, options.ownership);
assert.strictEqual(machineMasterRawUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(machineMasterRawUpdated.modelNo, options.modelNo);
assert.strictEqual(machineMasterRawUpdated.serialNo, options.serialNo);
assert.strictEqual(machineMasterRawUpdated.commissionDate, options.commissionDate);
    });
  });

  describe("#delete", () => {
  let machineMasterRawDeleted;
    beforeEach(async () => {
      machineMasterRawDeleted = await thisService.remove(machineMasterRawCreated._id);
    });

    it("should delete a machineMasterRaw", async () => {
      assert.strictEqual(machineMasterRawDeleted._id, machineMasterRawCreated._id);
    });
  });
});