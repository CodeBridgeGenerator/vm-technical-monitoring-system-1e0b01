const assert = require("assert");
const app = require("../../src/app");

describe("atlasChecklists service", () => {
  let thisService;
  let atlasChecklistCreated;

  beforeEach(async () => {
    thisService = await app.service("atlasChecklists");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (atlasChecklists)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      atlasChecklistCreated = await thisService.create(options);
    });

    it("should create a new atlasChecklist", () => {
      assert.strictEqual(atlasChecklistCreated.name, options.name);
assert.strictEqual(atlasChecklistCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a atlasChecklist by ID", async () => {
      const retrieved = await thisService.get(atlasChecklistCreated._id);
      assert.strictEqual(retrieved._id, atlasChecklistCreated._id);
    });
  });

  describe("#update", () => {
    let atlasChecklistUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      atlasChecklistUpdated = await thisService.update(atlasChecklistCreated._id, options);
    });

    it("should update an existing atlasChecklist ", async () => {
      assert.strictEqual(atlasChecklistUpdated.name, options.name);
assert.strictEqual(atlasChecklistUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let atlasChecklistDeleted;
    beforeEach(async () => {
      atlasChecklistDeleted = await thisService.remove(atlasChecklistCreated._id);
    });

    it("should delete a atlasChecklist", async () => {
      assert.strictEqual(atlasChecklistDeleted._id, atlasChecklistCreated._id);
    });
  });
});