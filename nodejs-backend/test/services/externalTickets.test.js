const assert = require("assert");
const app = require("../../src/app");

describe("externalTickets service", () => {
  let thisService;
  let externalTicketCreated;

  beforeEach(async () => {
    thisService = await app.service("externalTickets");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (externalTickets)");
  });

  describe("#create", () => {
    const options = {"machineId":"aasdfasdfasdfadsfadfa","checklistResponse":"new value","assignedSupervisor":"new value","assignedTechnician":"new value","status":"new value","startTime":1764160735664,"endTime":1764160735664};

    beforeEach(async () => {
      externalTicketCreated = await thisService.create(options);
    });

    it("should create a new externalTicket", () => {
      assert.strictEqual(externalTicketCreated.machineId, options.machineId);
assert.strictEqual(externalTicketCreated.checklistResponse, options.checklistResponse);
assert.strictEqual(externalTicketCreated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(externalTicketCreated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(externalTicketCreated.status, options.status);
assert.strictEqual(externalTicketCreated.startTime, options.startTime);
assert.strictEqual(externalTicketCreated.endTime, options.endTime);
    });
  });

  describe("#get", () => {
    it("should retrieve a externalTicket by ID", async () => {
      const retrieved = await thisService.get(externalTicketCreated._id);
      assert.strictEqual(retrieved._id, externalTicketCreated._id);
    });
  });

  describe("#update", () => {
    let externalTicketUpdated;
    const options = {"machineId":"345345345345345345345","checklistResponse":"updated value","assignedSupervisor":"updated value","assignedTechnician":"updated value","status":"updated value","startTime":null,"endTime":null};

    beforeEach(async () => {
      externalTicketUpdated = await thisService.update(externalTicketCreated._id, options);
    });

    it("should update an existing externalTicket ", async () => {
      assert.strictEqual(externalTicketUpdated.machineId, options.machineId);
assert.strictEqual(externalTicketUpdated.checklistResponse, options.checklistResponse);
assert.strictEqual(externalTicketUpdated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(externalTicketUpdated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(externalTicketUpdated.status, options.status);
assert.strictEqual(externalTicketUpdated.startTime, options.startTime);
assert.strictEqual(externalTicketUpdated.endTime, options.endTime);
    });
  });

  describe("#delete", () => {
  let externalTicketDeleted;
    beforeEach(async () => {
      externalTicketDeleted = await thisService.remove(externalTicketCreated._id);
    });

    it("should delete a externalTicket", async () => {
      assert.strictEqual(externalTicketDeleted._id, externalTicketCreated._id);
    });
  });
});