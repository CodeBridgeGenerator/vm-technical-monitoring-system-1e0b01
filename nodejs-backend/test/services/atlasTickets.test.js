const assert = require("assert");
const app = require("../../src/app");

describe("atlasTickets service", () => {
  let thisService;
  let atlasTicketCreated;

  beforeEach(async () => {
    thisService = await app.service("atlasTickets");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (atlasTickets)");
  });

  describe("#create", () => {
    const options = {"machineId":"aasdfasdfasdfadsfadfa","checklistResponse":"new value","assignedSupervisor":"new value","assignedTechnician":"new value","status":"new value","startTime":1764160735714,"endTime":1764160735714};

    beforeEach(async () => {
      atlasTicketCreated = await thisService.create(options);
    });

    it("should create a new atlasTicket", () => {
      assert.strictEqual(atlasTicketCreated.machineId, options.machineId);
assert.strictEqual(atlasTicketCreated.checklistResponse, options.checklistResponse);
assert.strictEqual(atlasTicketCreated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(atlasTicketCreated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(atlasTicketCreated.status, options.status);
assert.strictEqual(atlasTicketCreated.startTime, options.startTime);
assert.strictEqual(atlasTicketCreated.endTime, options.endTime);
    });
  });

  describe("#get", () => {
    it("should retrieve a atlasTicket by ID", async () => {
      const retrieved = await thisService.get(atlasTicketCreated._id);
      assert.strictEqual(retrieved._id, atlasTicketCreated._id);
    });
  });

  describe("#update", () => {
    let atlasTicketUpdated;
    const options = {"machineId":"345345345345345345345","checklistResponse":"updated value","assignedSupervisor":"updated value","assignedTechnician":"updated value","status":"updated value","startTime":null,"endTime":null};

    beforeEach(async () => {
      atlasTicketUpdated = await thisService.update(atlasTicketCreated._id, options);
    });

    it("should update an existing atlasTicket ", async () => {
      assert.strictEqual(atlasTicketUpdated.machineId, options.machineId);
assert.strictEqual(atlasTicketUpdated.checklistResponse, options.checklistResponse);
assert.strictEqual(atlasTicketUpdated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(atlasTicketUpdated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(atlasTicketUpdated.status, options.status);
assert.strictEqual(atlasTicketUpdated.startTime, options.startTime);
assert.strictEqual(atlasTicketUpdated.endTime, options.endTime);
    });
  });

  describe("#delete", () => {
  let atlasTicketDeleted;
    beforeEach(async () => {
      atlasTicketDeleted = await thisService.remove(atlasTicketCreated._id);
    });

    it("should delete a atlasTicket", async () => {
      assert.strictEqual(atlasTicketDeleted._id, atlasTicketCreated._id);
    });
  });
});