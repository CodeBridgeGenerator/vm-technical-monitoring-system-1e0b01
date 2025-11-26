const assert = require("assert");
const app = require("../../src/app");

describe("incomingMachineTickets service", () => {
  let thisService;
  let incomingMachineTicketCreated;

  beforeEach(async () => {
    thisService = await app.service("incomingMachineTickets");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (incomingMachineTickets)");
  });

  describe("#create", () => {
    const options = {"machineId":"aasdfasdfasdfadsfadfa","checklistResponse":"new value","assignedSupervisors":"new value","selectedJobStations":"new value","startTime":"new value","endTime":"new value","status":"new value"};

    beforeEach(async () => {
      incomingMachineTicketCreated = await thisService.create(options);
    });

    it("should create a new incomingMachineTicket", () => {
      assert.strictEqual(incomingMachineTicketCreated.machineId, options.machineId);
assert.strictEqual(incomingMachineTicketCreated.checklistResponse, options.checklistResponse);
assert.strictEqual(incomingMachineTicketCreated.assignedSupervisors, options.assignedSupervisors);
assert.strictEqual(incomingMachineTicketCreated.selectedJobStations, options.selectedJobStations);
assert.strictEqual(incomingMachineTicketCreated.startTime, options.startTime);
assert.strictEqual(incomingMachineTicketCreated.endTime, options.endTime);
assert.strictEqual(incomingMachineTicketCreated.status, options.status);
    });
  });

  describe("#get", () => {
    it("should retrieve a incomingMachineTicket by ID", async () => {
      const retrieved = await thisService.get(incomingMachineTicketCreated._id);
      assert.strictEqual(retrieved._id, incomingMachineTicketCreated._id);
    });
  });

  describe("#update", () => {
    let incomingMachineTicketUpdated;
    const options = {"machineId":"345345345345345345345","checklistResponse":"updated value","assignedSupervisors":"updated value","selectedJobStations":"updated value","startTime":"updated value","endTime":"updated value","status":"updated value"};

    beforeEach(async () => {
      incomingMachineTicketUpdated = await thisService.update(incomingMachineTicketCreated._id, options);
    });

    it("should update an existing incomingMachineTicket ", async () => {
      assert.strictEqual(incomingMachineTicketUpdated.machineId, options.machineId);
assert.strictEqual(incomingMachineTicketUpdated.checklistResponse, options.checklistResponse);
assert.strictEqual(incomingMachineTicketUpdated.assignedSupervisors, options.assignedSupervisors);
assert.strictEqual(incomingMachineTicketUpdated.selectedJobStations, options.selectedJobStations);
assert.strictEqual(incomingMachineTicketUpdated.startTime, options.startTime);
assert.strictEqual(incomingMachineTicketUpdated.endTime, options.endTime);
assert.strictEqual(incomingMachineTicketUpdated.status, options.status);
    });
  });

  describe("#delete", () => {
  let incomingMachineTicketDeleted;
    beforeEach(async () => {
      incomingMachineTicketDeleted = await thisService.remove(incomingMachineTicketCreated._id);
    });

    it("should delete a incomingMachineTicket", async () => {
      assert.strictEqual(incomingMachineTicketDeleted._id, incomingMachineTicketCreated._id);
    });
  });
});