const assert = require("assert");
const app = require("../../src/app");

describe("supervisorChecks service", () => {
  let thisService;
  let supervisorCheckCreated;

  beforeEach(async () => {
    thisService = await app.service("supervisorChecks");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (supervisorChecks)");
  });

  describe("#create", () => {
    const options = {"supervisorCheckListId":"aasdfasdfasdfadsfadfa","name":"new value","description":"new value"};

    beforeEach(async () => {
      supervisorCheckCreated = await thisService.create(options);
    });

    it("should create a new supervisorCheck", () => {
      assert.strictEqual(supervisorCheckCreated.supervisorCheckListId, options.supervisorCheckListId);
assert.strictEqual(supervisorCheckCreated.name, options.name);
assert.strictEqual(supervisorCheckCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a supervisorCheck by ID", async () => {
      const retrieved = await thisService.get(supervisorCheckCreated._id);
      assert.strictEqual(retrieved._id, supervisorCheckCreated._id);
    });
  });

  describe("#update", () => {
    let supervisorCheckUpdated;
    const options = {"supervisorCheckListId":"345345345345345345345","name":"updated value","description":"updated value"};

    beforeEach(async () => {
      supervisorCheckUpdated = await thisService.update(supervisorCheckCreated._id, options);
    });

    it("should update an existing supervisorCheck ", async () => {
      assert.strictEqual(supervisorCheckUpdated.supervisorCheckListId, options.supervisorCheckListId);
assert.strictEqual(supervisorCheckUpdated.name, options.name);
assert.strictEqual(supervisorCheckUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let supervisorCheckDeleted;
    beforeEach(async () => {
      supervisorCheckDeleted = await thisService.remove(supervisorCheckCreated._id);
    });

    it("should delete a supervisorCheck", async () => {
      assert.strictEqual(supervisorCheckDeleted._id, supervisorCheckCreated._id);
    });
  });
});