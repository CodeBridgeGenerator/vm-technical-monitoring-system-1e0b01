const assert = require("assert");
const app = require("../../src/app");

describe("externalPartRequests service", () => {
  let thisService;
  let externalPartRequestCreated;

  beforeEach(async () => {
    thisService = await app.service("externalPartRequests");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (externalPartRequests)");
  });

  describe("#create", () => {
    const options = {"partName":"aasdfasdfasdfadsfadfa","quantity":23,"status":"new value","comment":"new value","requestedDate":1764160737754,"externalTicket":"aasdfasdfasdfadsfadfa","technician":"aasdfasdfasdfadsfadfa","approvedDate":1764160737754};

    beforeEach(async () => {
      externalPartRequestCreated = await thisService.create(options);
    });

    it("should create a new externalPartRequest", () => {
      assert.strictEqual(externalPartRequestCreated.partName, options.partName);
assert.strictEqual(externalPartRequestCreated.quantity, options.quantity);
assert.strictEqual(externalPartRequestCreated.status, options.status);
assert.strictEqual(externalPartRequestCreated.comment, options.comment);
assert.strictEqual(externalPartRequestCreated.requestedDate, options.requestedDate);
assert.strictEqual(externalPartRequestCreated.externalTicket, options.externalTicket);
assert.strictEqual(externalPartRequestCreated.technician, options.technician);
assert.strictEqual(externalPartRequestCreated.approvedDate, options.approvedDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a externalPartRequest by ID", async () => {
      const retrieved = await thisService.get(externalPartRequestCreated._id);
      assert.strictEqual(retrieved._id, externalPartRequestCreated._id);
    });
  });

  describe("#update", () => {
    let externalPartRequestUpdated;
    const options = {"partName":"345345345345345345345","quantity":100,"status":"updated value","comment":"updated value","requestedDate":null,"externalTicket":"345345345345345345345","technician":"345345345345345345345","approvedDate":null};

    beforeEach(async () => {
      externalPartRequestUpdated = await thisService.update(externalPartRequestCreated._id, options);
    });

    it("should update an existing externalPartRequest ", async () => {
      assert.strictEqual(externalPartRequestUpdated.partName, options.partName);
assert.strictEqual(externalPartRequestUpdated.quantity, options.quantity);
assert.strictEqual(externalPartRequestUpdated.status, options.status);
assert.strictEqual(externalPartRequestUpdated.comment, options.comment);
assert.strictEqual(externalPartRequestUpdated.requestedDate, options.requestedDate);
assert.strictEqual(externalPartRequestUpdated.externalTicket, options.externalTicket);
assert.strictEqual(externalPartRequestUpdated.technician, options.technician);
assert.strictEqual(externalPartRequestUpdated.approvedDate, options.approvedDate);
    });
  });

  describe("#delete", () => {
  let externalPartRequestDeleted;
    beforeEach(async () => {
      externalPartRequestDeleted = await thisService.remove(externalPartRequestCreated._id);
    });

    it("should delete a externalPartRequest", async () => {
      assert.strictEqual(externalPartRequestDeleted._id, externalPartRequestCreated._id);
    });
  });
});