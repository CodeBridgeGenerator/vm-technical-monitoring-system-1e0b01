const assert = require("assert");
const app = require("../../src/app");

describe("locationMaster service", () => {
  let thisService;
  let locationMasterCreated;

  beforeEach(async () => {
    thisService = await app.service("locationMaster");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (locationMaster)");
  });

  describe("#create", () => {
    const options = {"name":"new value","code":"new value","type":"new value","area":"new value","description":"new value","supervisor":"new value"};

    beforeEach(async () => {
      locationMasterCreated = await thisService.create(options);
    });

    it("should create a new locationMaster", () => {
      assert.strictEqual(locationMasterCreated.name, options.name);
assert.strictEqual(locationMasterCreated.code, options.code);
assert.strictEqual(locationMasterCreated.type, options.type);
assert.strictEqual(locationMasterCreated.area, options.area);
assert.strictEqual(locationMasterCreated.description, options.description);
assert.strictEqual(locationMasterCreated.supervisor, options.supervisor);
    });
  });

  describe("#get", () => {
    it("should retrieve a locationMaster by ID", async () => {
      const retrieved = await thisService.get(locationMasterCreated._id);
      assert.strictEqual(retrieved._id, locationMasterCreated._id);
    });
  });

  describe("#update", () => {
    let locationMasterUpdated;
    const options = {"name":"updated value","code":"updated value","type":"updated value","area":"updated value","description":"updated value","supervisor":"updated value"};

    beforeEach(async () => {
      locationMasterUpdated = await thisService.update(locationMasterCreated._id, options);
    });

    it("should update an existing locationMaster ", async () => {
      assert.strictEqual(locationMasterUpdated.name, options.name);
assert.strictEqual(locationMasterUpdated.code, options.code);
assert.strictEqual(locationMasterUpdated.type, options.type);
assert.strictEqual(locationMasterUpdated.area, options.area);
assert.strictEqual(locationMasterUpdated.description, options.description);
assert.strictEqual(locationMasterUpdated.supervisor, options.supervisor);
    });
  });

  describe("#delete", () => {
  let locationMasterDeleted;
    beforeEach(async () => {
      locationMasterDeleted = await thisService.remove(locationMasterCreated._id);
    });

    it("should delete a locationMaster", async () => {
      assert.strictEqual(locationMasterDeleted._id, locationMasterCreated._id);
    });
  });
});