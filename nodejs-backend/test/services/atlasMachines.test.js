const assert = require("assert");
const app = require("../../src/app");

describe("atlasMachines service", () => {
  let thisService;
  let atlasMachineCreated;

  beforeEach(async () => {
    thisService = await app.service("atlasMachines");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (atlasMachines)");
  });

  describe("#create", () => {
    const options = {"ownership":"aasdfasdfasdfadsfadfa","vendingMachineCode":"new value","modelNo":"new value","serialNumber":"new value","vendingMachineType":"aasdfasdfasdfadsfadfa","commissionDate":1764160737461};

    beforeEach(async () => {
      atlasMachineCreated = await thisService.create(options);
    });

    it("should create a new atlasMachine", () => {
      assert.strictEqual(atlasMachineCreated.ownership, options.ownership);
assert.strictEqual(atlasMachineCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(atlasMachineCreated.modelNo, options.modelNo);
assert.strictEqual(atlasMachineCreated.serialNumber, options.serialNumber);
assert.strictEqual(atlasMachineCreated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(atlasMachineCreated.commissionDate, options.commissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a atlasMachine by ID", async () => {
      const retrieved = await thisService.get(atlasMachineCreated._id);
      assert.strictEqual(retrieved._id, atlasMachineCreated._id);
    });
  });

  describe("#update", () => {
    let atlasMachineUpdated;
    const options = {"ownership":"345345345345345345345","vendingMachineCode":"updated value","modelNo":"updated value","serialNumber":"updated value","vendingMachineType":"345345345345345345345","commissionDate":null};

    beforeEach(async () => {
      atlasMachineUpdated = await thisService.update(atlasMachineCreated._id, options);
    });

    it("should update an existing atlasMachine ", async () => {
      assert.strictEqual(atlasMachineUpdated.ownership, options.ownership);
assert.strictEqual(atlasMachineUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(atlasMachineUpdated.modelNo, options.modelNo);
assert.strictEqual(atlasMachineUpdated.serialNumber, options.serialNumber);
assert.strictEqual(atlasMachineUpdated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(atlasMachineUpdated.commissionDate, options.commissionDate);
    });
  });

  describe("#delete", () => {
  let atlasMachineDeleted;
    beforeEach(async () => {
      atlasMachineDeleted = await thisService.remove(atlasMachineCreated._id);
    });

    it("should delete a atlasMachine", async () => {
      assert.strictEqual(atlasMachineDeleted._id, atlasMachineCreated._id);
    });
  });
});