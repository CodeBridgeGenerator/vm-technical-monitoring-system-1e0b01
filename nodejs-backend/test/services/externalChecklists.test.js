const assert = require("assert");
const app = require("../../src/app");

describe("externalChecklists service", () => {
  let thisService;
  let externalChecklistCreated;

  beforeEach(async () => {
    thisService = await app.service("externalChecklists");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (externalChecklists)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      externalChecklistCreated = await thisService.create(options);
    });

    it("should create a new externalChecklist", () => {
      assert.strictEqual(externalChecklistCreated.name, options.name);
assert.strictEqual(externalChecklistCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a externalChecklist by ID", async () => {
      const retrieved = await thisService.get(externalChecklistCreated._id);
      assert.strictEqual(retrieved._id, externalChecklistCreated._id);
    });
  });

  describe("#update", () => {
    let externalChecklistUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      externalChecklistUpdated = await thisService.update(externalChecklistCreated._id, options);
    });

    it("should update an existing externalChecklist ", async () => {
      assert.strictEqual(externalChecklistUpdated.name, options.name);
assert.strictEqual(externalChecklistUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let externalChecklistDeleted;
    beforeEach(async () => {
      externalChecklistDeleted = await thisService.remove(externalChecklistCreated._id);
    });

    it("should delete a externalChecklist", async () => {
      assert.strictEqual(externalChecklistDeleted._id, externalChecklistCreated._id);
    });
  });
});