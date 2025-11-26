const assert = require("assert");
const app = require("../../src/app");

describe("etikaTickets service", () => {
  let thisService;
  let etikaTicketCreated;

  beforeEach(async () => {
    thisService = await app.service("etikaTickets");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (etikaTickets)");
  });

  describe("#create", () => {
    const options = {"machineId":"aasdfasdfasdfadsfadfa","checklistResponse":"new value","etikaRequestor":"aasdfasdfasdfadsfadfa","assignedSupervisor":"aasdfasdfasdfadsfadfa","assignedTechnician":"aasdfasdfasdfadsfadfa","status":"new value","startTime":1764160737925,"endTime":1764160737925,"supervisorStartTime":1764160737925,"supervisorEndTime":1764160737925,"technicianStartTime":1764160737925,"technicianEndTime":1764160737925,"comments":"new value","machineImage":"new value"};

    beforeEach(async () => {
      etikaTicketCreated = await thisService.create(options);
    });

    it("should create a new etikaTicket", () => {
      assert.strictEqual(etikaTicketCreated.machineId, options.machineId);
assert.strictEqual(etikaTicketCreated.checklistResponse, options.checklistResponse);
assert.strictEqual(etikaTicketCreated.etikaRequestor, options.etikaRequestor);
assert.strictEqual(etikaTicketCreated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(etikaTicketCreated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(etikaTicketCreated.status, options.status);
assert.strictEqual(etikaTicketCreated.startTime, options.startTime);
assert.strictEqual(etikaTicketCreated.endTime, options.endTime);
assert.strictEqual(etikaTicketCreated.supervisorStartTime, options.supervisorStartTime);
assert.strictEqual(etikaTicketCreated.supervisorEndTime, options.supervisorEndTime);
assert.strictEqual(etikaTicketCreated.technicianStartTime, options.technicianStartTime);
assert.strictEqual(etikaTicketCreated.technicianEndTime, options.technicianEndTime);
assert.strictEqual(etikaTicketCreated.comments, options.comments);
assert.strictEqual(etikaTicketCreated.machineImage, options.machineImage);
    });
  });

  describe("#get", () => {
    it("should retrieve a etikaTicket by ID", async () => {
      const retrieved = await thisService.get(etikaTicketCreated._id);
      assert.strictEqual(retrieved._id, etikaTicketCreated._id);
    });
  });

  describe("#update", () => {
    let etikaTicketUpdated;
    const options = {"machineId":"345345345345345345345","checklistResponse":"updated value","etikaRequestor":"345345345345345345345","assignedSupervisor":"345345345345345345345","assignedTechnician":"345345345345345345345","status":"updated value","startTime":null,"endTime":null,"supervisorStartTime":null,"supervisorEndTime":null,"technicianStartTime":null,"technicianEndTime":null,"comments":"updated value","machineImage":"updated value"};

    beforeEach(async () => {
      etikaTicketUpdated = await thisService.update(etikaTicketCreated._id, options);
    });

    it("should update an existing etikaTicket ", async () => {
      assert.strictEqual(etikaTicketUpdated.machineId, options.machineId);
assert.strictEqual(etikaTicketUpdated.checklistResponse, options.checklistResponse);
assert.strictEqual(etikaTicketUpdated.etikaRequestor, options.etikaRequestor);
assert.strictEqual(etikaTicketUpdated.assignedSupervisor, options.assignedSupervisor);
assert.strictEqual(etikaTicketUpdated.assignedTechnician, options.assignedTechnician);
assert.strictEqual(etikaTicketUpdated.status, options.status);
assert.strictEqual(etikaTicketUpdated.startTime, options.startTime);
assert.strictEqual(etikaTicketUpdated.endTime, options.endTime);
assert.strictEqual(etikaTicketUpdated.supervisorStartTime, options.supervisorStartTime);
assert.strictEqual(etikaTicketUpdated.supervisorEndTime, options.supervisorEndTime);
assert.strictEqual(etikaTicketUpdated.technicianStartTime, options.technicianStartTime);
assert.strictEqual(etikaTicketUpdated.technicianEndTime, options.technicianEndTime);
assert.strictEqual(etikaTicketUpdated.comments, options.comments);
assert.strictEqual(etikaTicketUpdated.machineImage, options.machineImage);
    });
  });

  describe("#delete", () => {
  let etikaTicketDeleted;
    beforeEach(async () => {
      etikaTicketDeleted = await thisService.remove(etikaTicketCreated._id);
    });

    it("should delete a etikaTicket", async () => {
      assert.strictEqual(etikaTicketDeleted._id, etikaTicketCreated._id);
    });
  });
});