const assert = require("assert");
const app = require("../../src/app");

describe("closureStates service", () => {
  let thisService;
  let closureStateCreated;

  beforeEach(async () => {
    thisService = await app.service("closureStates");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (closureStates)");
  });

  describe("#create", () => {
    const options = {"status":"new value","description":"new value"};

    beforeEach(async () => {
      closureStateCreated = await thisService.create(options);
    });

    it("should create a new closureState", () => {
      assert.strictEqual(closureStateCreated.status, options.status);
assert.strictEqual(closureStateCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a closureState by ID", async () => {
      const retrieved = await thisService.get(closureStateCreated._id);
      assert.strictEqual(retrieved._id, closureStateCreated._id);
    });
  });

  describe("#update", () => {
    let closureStateUpdated;
    const options = {"status":"updated value","description":"updated value"};

    beforeEach(async () => {
      closureStateUpdated = await thisService.update(closureStateCreated._id, options);
    });

    it("should update an existing closureState ", async () => {
      assert.strictEqual(closureStateUpdated.status, options.status);
assert.strictEqual(closureStateUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let closureStateDeleted;
    beforeEach(async () => {
      closureStateDeleted = await thisService.remove(closureStateCreated._id);
    });

    it("should delete a closureState", async () => {
      assert.strictEqual(closureStateDeleted._id, closureStateCreated._id);
    });
  });
});