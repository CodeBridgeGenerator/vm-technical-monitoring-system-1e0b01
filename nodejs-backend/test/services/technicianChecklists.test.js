const assert = require("assert");
const app = require("../../src/app");

describe("technicianChecklists service", () => {
  let thisService;
  let technicianChecklistCreated;

  beforeEach(async () => {
    thisService = await app.service("technicianChecklists");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (technicianChecklists)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      technicianChecklistCreated = await thisService.create(options);
    });

    it("should create a new technicianChecklist", () => {
      assert.strictEqual(technicianChecklistCreated.name, options.name);
assert.strictEqual(technicianChecklistCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a technicianChecklist by ID", async () => {
      const retrieved = await thisService.get(technicianChecklistCreated._id);
      assert.strictEqual(retrieved._id, technicianChecklistCreated._id);
    });
  });

  describe("#update", () => {
    let technicianChecklistUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      technicianChecklistUpdated = await thisService.update(technicianChecklistCreated._id, options);
    });

    it("should update an existing technicianChecklist ", async () => {
      assert.strictEqual(technicianChecklistUpdated.name, options.name);
assert.strictEqual(technicianChecklistUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let technicianChecklistDeleted;
    beforeEach(async () => {
      technicianChecklistDeleted = await thisService.remove(technicianChecklistCreated._id);
    });

    it("should delete a technicianChecklist", async () => {
      assert.strictEqual(technicianChecklistDeleted._id, technicianChecklistCreated._id);
    });
  });
});