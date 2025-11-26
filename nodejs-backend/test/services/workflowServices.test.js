const assert = require("assert");
const app = require("../../src/app");

describe("workflowServices service", () => {
  let thisService;
  let workflowServiceCreated;

  beforeEach(async () => {
    thisService = await app.service("workflowServices");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (workflowServices)");
  });

  describe("#create", () => {
    const options = {"queueName":"new value","type":"new value","data":"new value","status":"new value","jobId":"new value","attemptsMade":23,"error":"new value"};

    beforeEach(async () => {
      workflowServiceCreated = await thisService.create(options);
    });

    it("should create a new workflowService", () => {
      assert.strictEqual(workflowServiceCreated.queueName, options.queueName);
assert.strictEqual(workflowServiceCreated.type, options.type);
assert.strictEqual(workflowServiceCreated.data, options.data);
assert.strictEqual(workflowServiceCreated.status, options.status);
assert.strictEqual(workflowServiceCreated.jobId, options.jobId);
assert.strictEqual(workflowServiceCreated.attemptsMade, options.attemptsMade);
assert.strictEqual(workflowServiceCreated.error, options.error);
    });
  });

  describe("#get", () => {
    it("should retrieve a workflowService by ID", async () => {
      const retrieved = await thisService.get(workflowServiceCreated._id);
      assert.strictEqual(retrieved._id, workflowServiceCreated._id);
    });
  });

  describe("#update", () => {
    let workflowServiceUpdated;
    const options = {"queueName":"updated value","type":"updated value","data":"updated value","status":"updated value","jobId":"updated value","attemptsMade":100,"error":"updated value"};

    beforeEach(async () => {
      workflowServiceUpdated = await thisService.update(workflowServiceCreated._id, options);
    });

    it("should update an existing workflowService ", async () => {
      assert.strictEqual(workflowServiceUpdated.queueName, options.queueName);
assert.strictEqual(workflowServiceUpdated.type, options.type);
assert.strictEqual(workflowServiceUpdated.data, options.data);
assert.strictEqual(workflowServiceUpdated.status, options.status);
assert.strictEqual(workflowServiceUpdated.jobId, options.jobId);
assert.strictEqual(workflowServiceUpdated.attemptsMade, options.attemptsMade);
assert.strictEqual(workflowServiceUpdated.error, options.error);
    });
  });

  describe("#delete", () => {
  let workflowServiceDeleted;
    beforeEach(async () => {
      workflowServiceDeleted = await thisService.remove(workflowServiceCreated._id);
    });

    it("should delete a workflowService", async () => {
      assert.strictEqual(workflowServiceDeleted._id, workflowServiceCreated._id);
    });
  });
});