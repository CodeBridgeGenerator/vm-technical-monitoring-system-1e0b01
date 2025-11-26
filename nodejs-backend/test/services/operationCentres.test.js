const assert = require("assert");
const app = require("../../src/app");

describe("operationCentres service", () => {
  let thisService;
  let operationCentreCreated;

  beforeEach(async () => {
    thisService = await app.service("operationCentres");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (operationCentres)");
  });

  describe("#create", () => {
    const options = {"name":"new value","code":"aasdfasdfasdfadsfadfa","description":"new value"};

    beforeEach(async () => {
      operationCentreCreated = await thisService.create(options);
    });

    it("should create a new operationCentre", () => {
      assert.strictEqual(operationCentreCreated.name, options.name);
assert.strictEqual(operationCentreCreated.code, options.code);
assert.strictEqual(operationCentreCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a operationCentre by ID", async () => {
      const retrieved = await thisService.get(operationCentreCreated._id);
      assert.strictEqual(retrieved._id, operationCentreCreated._id);
    });
  });

  describe("#update", () => {
    let operationCentreUpdated;
    const options = {"name":"updated value","code":"345345345345345345345","description":"updated value"};

    beforeEach(async () => {
      operationCentreUpdated = await thisService.update(operationCentreCreated._id, options);
    });

    it("should update an existing operationCentre ", async () => {
      assert.strictEqual(operationCentreUpdated.name, options.name);
assert.strictEqual(operationCentreUpdated.code, options.code);
assert.strictEqual(operationCentreUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let operationCentreDeleted;
    beforeEach(async () => {
      operationCentreDeleted = await thisService.remove(operationCentreCreated._id);
    });

    it("should delete a operationCentre", async () => {
      assert.strictEqual(operationCentreDeleted._id, operationCentreCreated._id);
    });
  });
});