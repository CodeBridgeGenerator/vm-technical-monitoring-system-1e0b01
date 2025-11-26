const assert = require("assert");
const app = require("../../src/app");

describe("memMachines service", () => {
  let thisService;
  let memMachineCreated;

  beforeEach(async () => {
    thisService = await app.service("memMachines");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memMachines)");
  });

  describe("#create", () => {
    const options = {"ownership":"aasdfasdfasdfadsfadfa","vendingMachineCode":"new value","modelNo":"new value","serialNumber":"new value","vendingMachineType":"aasdfasdfasdfadsfadfa","comissionDate":1764160737977};

    beforeEach(async () => {
      memMachineCreated = await thisService.create(options);
    });

    it("should create a new memMachine", () => {
      assert.strictEqual(memMachineCreated.ownership, options.ownership);
assert.strictEqual(memMachineCreated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(memMachineCreated.modelNo, options.modelNo);
assert.strictEqual(memMachineCreated.serialNumber, options.serialNumber);
assert.strictEqual(memMachineCreated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(memMachineCreated.comissionDate, options.comissionDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a memMachine by ID", async () => {
      const retrieved = await thisService.get(memMachineCreated._id);
      assert.strictEqual(retrieved._id, memMachineCreated._id);
    });
  });

  describe("#update", () => {
    let memMachineUpdated;
    const options = {"ownership":"345345345345345345345","vendingMachineCode":"updated value","modelNo":"updated value","serialNumber":"updated value","vendingMachineType":"345345345345345345345","comissionDate":null};

    beforeEach(async () => {
      memMachineUpdated = await thisService.update(memMachineCreated._id, options);
    });

    it("should update an existing memMachine ", async () => {
      assert.strictEqual(memMachineUpdated.ownership, options.ownership);
assert.strictEqual(memMachineUpdated.vendingMachineCode, options.vendingMachineCode);
assert.strictEqual(memMachineUpdated.modelNo, options.modelNo);
assert.strictEqual(memMachineUpdated.serialNumber, options.serialNumber);
assert.strictEqual(memMachineUpdated.vendingMachineType, options.vendingMachineType);
assert.strictEqual(memMachineUpdated.comissionDate, options.comissionDate);
    });
  });

  describe("#delete", () => {
  let memMachineDeleted;
    beforeEach(async () => {
      memMachineDeleted = await thisService.remove(memMachineCreated._id);
    });

    it("should delete a memMachine", async () => {
      assert.strictEqual(memMachineDeleted._id, memMachineCreated._id);
    });
  });
});