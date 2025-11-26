const assert = require("assert");
const app = require("../../src/app");

describe("atlasChecks service", () => {
  let thisService;
  let atlasCheckCreated;

  beforeEach(async () => {
    thisService = await app.service("atlasChecks");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (atlasChecks)");
  });

  describe("#create", () => {
    const options = {"atlasCheckListId":"aasdfasdfasdfadsfadfa","name":"new value","description":"new value"};

    beforeEach(async () => {
      atlasCheckCreated = await thisService.create(options);
    });

    it("should create a new atlasCheck", () => {
      assert.strictEqual(atlasCheckCreated.atlasCheckListId, options.atlasCheckListId);
assert.strictEqual(atlasCheckCreated.name, options.name);
assert.strictEqual(atlasCheckCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a atlasCheck by ID", async () => {
      const retrieved = await thisService.get(atlasCheckCreated._id);
      assert.strictEqual(retrieved._id, atlasCheckCreated._id);
    });
  });

  describe("#update", () => {
    let atlasCheckUpdated;
    const options = {"atlasCheckListId":"345345345345345345345","name":"updated value","description":"updated value"};

    beforeEach(async () => {
      atlasCheckUpdated = await thisService.update(atlasCheckCreated._id, options);
    });

    it("should update an existing atlasCheck ", async () => {
      assert.strictEqual(atlasCheckUpdated.atlasCheckListId, options.atlasCheckListId);
assert.strictEqual(atlasCheckUpdated.name, options.name);
assert.strictEqual(atlasCheckUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let atlasCheckDeleted;
    beforeEach(async () => {
      atlasCheckDeleted = await thisService.remove(atlasCheckCreated._id);
    });

    it("should delete a atlasCheck", async () => {
      assert.strictEqual(atlasCheckDeleted._id, atlasCheckCreated._id);
    });
  });
});