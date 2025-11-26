const assert = require("assert");
const app = require("../../src/app");

describe("incomingMachineChecklists service", () => {
  let thisService;
  let incomingMachineChecklistCreated;

  beforeEach(async () => {
    thisService = await app.service("incomingMachineChecklists");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (incomingMachineChecklists)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      incomingMachineChecklistCreated = await thisService.create(options);
    });

    it("should create a new incomingMachineChecklist", () => {
      assert.strictEqual(incomingMachineChecklistCreated.name, options.name);
assert.strictEqual(incomingMachineChecklistCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a incomingMachineChecklist by ID", async () => {
      const retrieved = await thisService.get(incomingMachineChecklistCreated._id);
      assert.strictEqual(retrieved._id, incomingMachineChecklistCreated._id);
    });
  });

  describe("#update", () => {
    let incomingMachineChecklistUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      incomingMachineChecklistUpdated = await thisService.update(incomingMachineChecklistCreated._id, options);
    });

    it("should update an existing incomingMachineChecklist ", async () => {
      assert.strictEqual(incomingMachineChecklistUpdated.name, options.name);
assert.strictEqual(incomingMachineChecklistUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let incomingMachineChecklistDeleted;
    beforeEach(async () => {
      incomingMachineChecklistDeleted = await thisService.remove(incomingMachineChecklistCreated._id);
    });

    it("should delete a incomingMachineChecklist", async () => {
      assert.strictEqual(incomingMachineChecklistDeleted._id, incomingMachineChecklistCreated._id);
    });
  });
});