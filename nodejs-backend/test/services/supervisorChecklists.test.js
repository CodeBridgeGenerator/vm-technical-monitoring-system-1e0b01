const assert = require("assert");
const app = require("../../src/app");

describe("supervisorChecklists service", () => {
  let thisService;
  let supervisorChecklistCreated;

  beforeEach(async () => {
    thisService = await app.service("supervisorChecklists");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (supervisorChecklists)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      supervisorChecklistCreated = await thisService.create(options);
    });

    it("should create a new supervisorChecklist", () => {
      assert.strictEqual(supervisorChecklistCreated.name, options.name);
assert.strictEqual(supervisorChecklistCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a supervisorChecklist by ID", async () => {
      const retrieved = await thisService.get(supervisorChecklistCreated._id);
      assert.strictEqual(retrieved._id, supervisorChecklistCreated._id);
    });
  });

  describe("#update", () => {
    let supervisorChecklistUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      supervisorChecklistUpdated = await thisService.update(supervisorChecklistCreated._id, options);
    });

    it("should update an existing supervisorChecklist ", async () => {
      assert.strictEqual(supervisorChecklistUpdated.name, options.name);
assert.strictEqual(supervisorChecklistUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let supervisorChecklistDeleted;
    beforeEach(async () => {
      supervisorChecklistDeleted = await thisService.remove(supervisorChecklistCreated._id);
    });

    it("should delete a supervisorChecklist", async () => {
      assert.strictEqual(supervisorChecklistDeleted._id, supervisorChecklistCreated._id);
    });
  });
});