const assert = require("assert");
const app = require("../../src/app");

describe("externalChecks service", () => {
  let thisService;
  let externalCheckCreated;

  beforeEach(async () => {
    thisService = await app.service("externalChecks");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (externalChecks)");
  });

  describe("#create", () => {
    const options = {"checkListId":"aasdfasdfasdfadsfadfa","name":"new value","description":"new value"};

    beforeEach(async () => {
      externalCheckCreated = await thisService.create(options);
    });

    it("should create a new externalCheck", () => {
      assert.strictEqual(externalCheckCreated.checkListId, options.checkListId);
assert.strictEqual(externalCheckCreated.name, options.name);
assert.strictEqual(externalCheckCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a externalCheck by ID", async () => {
      const retrieved = await thisService.get(externalCheckCreated._id);
      assert.strictEqual(retrieved._id, externalCheckCreated._id);
    });
  });

  describe("#update", () => {
    let externalCheckUpdated;
    const options = {"checkListId":"345345345345345345345","name":"updated value","description":"updated value"};

    beforeEach(async () => {
      externalCheckUpdated = await thisService.update(externalCheckCreated._id, options);
    });

    it("should update an existing externalCheck ", async () => {
      assert.strictEqual(externalCheckUpdated.checkListId, options.checkListId);
assert.strictEqual(externalCheckUpdated.name, options.name);
assert.strictEqual(externalCheckUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let externalCheckDeleted;
    beforeEach(async () => {
      externalCheckDeleted = await thisService.remove(externalCheckCreated._id);
    });

    it("should delete a externalCheck", async () => {
      assert.strictEqual(externalCheckDeleted._id, externalCheckCreated._id);
    });
  });
});