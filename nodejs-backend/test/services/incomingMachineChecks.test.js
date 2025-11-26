const assert = require("assert");
const app = require("../../src/app");

describe("incomingMachineChecks service", () => {
  let thisService;
  let incomingMachineCheckCreated;

  beforeEach(async () => {
    thisService = await app.service("incomingMachineChecks");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (incomingMachineChecks)");
  });

  describe("#create", () => {
    const options = {"checkListId":"aasdfasdfasdfadsfadfa","name":"new value","description":"new value"};

    beforeEach(async () => {
      incomingMachineCheckCreated = await thisService.create(options);
    });

    it("should create a new incomingMachineCheck", () => {
      assert.strictEqual(incomingMachineCheckCreated.checkListId, options.checkListId);
assert.strictEqual(incomingMachineCheckCreated.name, options.name);
assert.strictEqual(incomingMachineCheckCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a incomingMachineCheck by ID", async () => {
      const retrieved = await thisService.get(incomingMachineCheckCreated._id);
      assert.strictEqual(retrieved._id, incomingMachineCheckCreated._id);
    });
  });

  describe("#update", () => {
    let incomingMachineCheckUpdated;
    const options = {"checkListId":"345345345345345345345","name":"updated value","description":"updated value"};

    beforeEach(async () => {
      incomingMachineCheckUpdated = await thisService.update(incomingMachineCheckCreated._id, options);
    });

    it("should update an existing incomingMachineCheck ", async () => {
      assert.strictEqual(incomingMachineCheckUpdated.checkListId, options.checkListId);
assert.strictEqual(incomingMachineCheckUpdated.name, options.name);
assert.strictEqual(incomingMachineCheckUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let incomingMachineCheckDeleted;
    beforeEach(async () => {
      incomingMachineCheckDeleted = await thisService.remove(incomingMachineCheckCreated._id);
    });

    it("should delete a incomingMachineCheck", async () => {
      assert.strictEqual(incomingMachineCheckDeleted._id, incomingMachineCheckCreated._id);
    });
  });
});