const assert = require("assert");
const app = require("../../src/app");

describe("vendingMachines service", () => {
  let thisService;
  let vendingMachineCreated;

  beforeEach(async () => {
    thisService = await app.service("vendingMachines");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (vendingMachines)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      vendingMachineCreated = await thisService.create(options);
    });

    it("should create a new vendingMachine", () => {
      assert.strictEqual(vendingMachineCreated.name, options.name);
assert.strictEqual(vendingMachineCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a vendingMachine by ID", async () => {
      const retrieved = await thisService.get(vendingMachineCreated._id);
      assert.strictEqual(retrieved._id, vendingMachineCreated._id);
    });
  });

  describe("#update", () => {
    let vendingMachineUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      vendingMachineUpdated = await thisService.update(vendingMachineCreated._id, options);
    });

    it("should update an existing vendingMachine ", async () => {
      assert.strictEqual(vendingMachineUpdated.name, options.name);
assert.strictEqual(vendingMachineUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let vendingMachineDeleted;
    beforeEach(async () => {
      vendingMachineDeleted = await thisService.remove(vendingMachineCreated._id);
    });

    it("should delete a vendingMachine", async () => {
      assert.strictEqual(vendingMachineDeleted._id, vendingMachineCreated._id);
    });
  });
});