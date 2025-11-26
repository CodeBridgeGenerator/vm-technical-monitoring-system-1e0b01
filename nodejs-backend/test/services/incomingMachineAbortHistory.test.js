const assert = require("assert");
const app = require("../../src/app");

describe("incomingMachineAbortHistory service", () => {
  let thisService;
  let incomingMachineAbortHistoryCreated;

  beforeEach(async () => {
    thisService = await app.service("incomingMachineAbortHistory");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (incomingMachineAbortHistory)");
  });

  describe("#create", () => {
    const options = {"ticketId":"aasdfasdfasdfadsfadfa","abortedBy":"aasdfasdfasdfadsfadfa","abortReason":"new value","abortedAt":1764160737573,"machineId":"aasdfasdfasdfadsfadfa","status":"new value"};

    beforeEach(async () => {
      incomingMachineAbortHistoryCreated = await thisService.create(options);
    });

    it("should create a new incomingMachineAbortHistory", () => {
      assert.strictEqual(incomingMachineAbortHistoryCreated.ticketId, options.ticketId);
assert.strictEqual(incomingMachineAbortHistoryCreated.abortedBy, options.abortedBy);
assert.strictEqual(incomingMachineAbortHistoryCreated.abortReason, options.abortReason);
assert.strictEqual(incomingMachineAbortHistoryCreated.abortedAt, options.abortedAt);
assert.strictEqual(incomingMachineAbortHistoryCreated.machineId, options.machineId);
assert.strictEqual(incomingMachineAbortHistoryCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a incomingMachineAbortHistory by ID", async () => {
      const retrieved = await thisService.get(incomingMachineAbortHistoryCreated._id);
      assert.strictEqual(retrieved._id, incomingMachineAbortHistoryCreated._id);
    });
  });

  describe("#update", () => {
    let incomingMachineAbortHistoryUpdated;
    const options = {"ticketId":"345345345345345345345","abortedBy":"345345345345345345345","abortReason":"updated value","abortedAt":null,"machineId":"345345345345345345345","status":"updated value"};

    beforeEach(async () => {
      incomingMachineAbortHistoryUpdated = await thisService.update(incomingMachineAbortHistoryCreated._id, options);
    });

    it("should update an existing incomingMachineAbortHistory ", async () => {
      assert.strictEqual(incomingMachineAbortHistoryUpdated.ticketId, options.ticketId);
assert.strictEqual(incomingMachineAbortHistoryUpdated.abortedBy, options.abortedBy);
assert.strictEqual(incomingMachineAbortHistoryUpdated.abortReason, options.abortReason);
assert.strictEqual(incomingMachineAbortHistoryUpdated.abortedAt, options.abortedAt);
assert.strictEqual(incomingMachineAbortHistoryUpdated.machineId, options.machineId);
assert.strictEqual(incomingMachineAbortHistoryUpdated.status, options.status);
    });
  });

  describe("#delete", () => {
  let incomingMachineAbortHistoryDeleted;
    beforeEach(async () => {
      incomingMachineAbortHistoryDeleted = await thisService.remove(incomingMachineAbortHistoryCreated._id);
    });

    it("should delete a incomingMachineAbortHistory", async () => {
      assert.strictEqual(incomingMachineAbortHistoryDeleted._id, incomingMachineAbortHistoryCreated._id);
    });
  });
});