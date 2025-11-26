const assert = require("assert");
const app = require("../../src/app");

describe("partRequestDetails service", () => {
  let thisService;
  let partRequestDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("partRequestDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (partRequestDetails)");
  });

  describe("#create", () => {
    const options = {"partName":"aasdfasdfasdfadsfadfa","quantity":23,"status":"new value","comment":"new value","requestedDate":1764160736776,"jobId":"aasdfasdfasdfadsfadfa","Technician":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      partRequestDetailCreated = await thisService.create(options);
    });

    it("should create a new partRequestDetail", () => {
      assert.strictEqual(partRequestDetailCreated.partName, options.partName);
assert.strictEqual(partRequestDetailCreated.quantity, options.quantity);
assert.strictEqual(partRequestDetailCreated.status, options.status);
assert.strictEqual(partRequestDetailCreated.comment, options.comment);
assert.strictEqual(partRequestDetailCreated.requestedDate, options.requestedDate);
assert.strictEqual(partRequestDetailCreated.jobId, options.jobId);
assert.strictEqual(partRequestDetailCreated.Technician, options.Technician);
    });
  });

  describe("#get", () => {
    it("should retrieve a partRequestDetail by ID", async () => {
      const retrieved = await thisService.get(partRequestDetailCreated._id);
      assert.strictEqual(retrieved._id, partRequestDetailCreated._id);
    });
  });

  describe("#update", () => {
    let partRequestDetailUpdated;
    const options = {"partName":"345345345345345345345","quantity":100,"status":"updated value","comment":"updated value","requestedDate":null,"jobId":"345345345345345345345","Technician":"345345345345345345345"};

    beforeEach(async () => {
      partRequestDetailUpdated = await thisService.update(partRequestDetailCreated._id, options);
    });

    it("should update an existing partRequestDetail ", async () => {
      assert.strictEqual(partRequestDetailUpdated.partName, options.partName);
assert.strictEqual(partRequestDetailUpdated.quantity, options.quantity);
assert.strictEqual(partRequestDetailUpdated.status, options.status);
assert.strictEqual(partRequestDetailUpdated.comment, options.comment);
assert.strictEqual(partRequestDetailUpdated.requestedDate, options.requestedDate);
assert.strictEqual(partRequestDetailUpdated.jobId, options.jobId);
assert.strictEqual(partRequestDetailUpdated.Technician, options.Technician);
    });
  });

  describe("#delete", () => {
  let partRequestDetailDeleted;
    beforeEach(async () => {
      partRequestDetailDeleted = await thisService.remove(partRequestDetailCreated._id);
    });

    it("should delete a partRequestDetail", async () => {
      assert.strictEqual(partRequestDetailDeleted._id, partRequestDetailCreated._id);
    });
  });
});