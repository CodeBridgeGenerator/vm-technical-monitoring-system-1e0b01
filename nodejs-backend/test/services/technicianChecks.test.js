const assert = require("assert");
const app = require("../../src/app");

describe("technicianChecks service", () => {
  let thisService;
  let technicianCheckCreated;

  beforeEach(async () => {
    thisService = await app.service("technicianChecks");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (technicianChecks)");
  });

  describe("#create", () => {
    const options = {"technicianCheckListId":"aasdfasdfasdfadsfadfa","name":"new value","description":"new value"};

    beforeEach(async () => {
      technicianCheckCreated = await thisService.create(options);
    });

    it("should create a new technicianCheck", () => {
      assert.strictEqual(technicianCheckCreated.technicianCheckListId, options.technicianCheckListId);
assert.strictEqual(technicianCheckCreated.name, options.name);
assert.strictEqual(technicianCheckCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a technicianCheck by ID", async () => {
      const retrieved = await thisService.get(technicianCheckCreated._id);
      assert.strictEqual(retrieved._id, technicianCheckCreated._id);
    });
  });

  describe("#update", () => {
    let technicianCheckUpdated;
    const options = {"technicianCheckListId":"345345345345345345345","name":"updated value","description":"updated value"};

    beforeEach(async () => {
      technicianCheckUpdated = await thisService.update(technicianCheckCreated._id, options);
    });

    it("should update an existing technicianCheck ", async () => {
      assert.strictEqual(technicianCheckUpdated.technicianCheckListId, options.technicianCheckListId);
assert.strictEqual(technicianCheckUpdated.name, options.name);
assert.strictEqual(technicianCheckUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let technicianCheckDeleted;
    beforeEach(async () => {
      technicianCheckDeleted = await thisService.remove(technicianCheckCreated._id);
    });

    it("should delete a technicianCheck", async () => {
      assert.strictEqual(technicianCheckDeleted._id, technicianCheckCreated._id);
    });
  });
});