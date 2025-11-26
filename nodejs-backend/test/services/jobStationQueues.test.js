const assert = require("assert");
const app = require("../../src/app");

describe("jobStationQueues service", () => {
  let thisService;
  let jobStationQueueCreated;

  beforeEach(async () => {
    thisService = await app.service("jobStationQueues");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (jobStationQueues)");
  });

  describe("#create", () => {
    const options = {"incomingMachineTicketId":"aasdfasdfasdfadsfadfa","selectedJobStations":"new value","status":"new value","priority":23};

    beforeEach(async () => {
      jobStationQueueCreated = await thisService.create(options);
    });

    it("should create a new jobStationQueue", () => {
      assert.strictEqual(jobStationQueueCreated.incomingMachineTicketId, options.incomingMachineTicketId);
assert.strictEqual(jobStationQueueCreated.selectedJobStations, options.selectedJobStations);
assert.strictEqual(jobStationQueueCreated.status, options.status);
assert.strictEqual(jobStationQueueCreated.priority, options.priority);
    });
  });

  describe("#get", () => {
    it("should retrieve a jobStationQueue by ID", async () => {
      const retrieved = await thisService.get(jobStationQueueCreated._id);
      assert.strictEqual(retrieved._id, jobStationQueueCreated._id);
    });
  });

  describe("#update", () => {
    let jobStationQueueUpdated;
    const options = {"incomingMachineTicketId":"345345345345345345345","selectedJobStations":"updated value","status":"updated value","priority":100};

    beforeEach(async () => {
      jobStationQueueUpdated = await thisService.update(jobStationQueueCreated._id, options);
    });

    it("should update an existing jobStationQueue ", async () => {
      assert.strictEqual(jobStationQueueUpdated.incomingMachineTicketId, options.incomingMachineTicketId);
assert.strictEqual(jobStationQueueUpdated.selectedJobStations, options.selectedJobStations);
assert.strictEqual(jobStationQueueUpdated.status, options.status);
assert.strictEqual(jobStationQueueUpdated.priority, options.priority);
    });
  });

  describe("#delete", () => {
  let jobStationQueueDeleted;
    beforeEach(async () => {
      jobStationQueueDeleted = await thisService.remove(jobStationQueueCreated._id);
    });

    it("should delete a jobStationQueue", async () => {
      assert.strictEqual(jobStationQueueDeleted._id, jobStationQueueCreated._id);
    });
  });
});