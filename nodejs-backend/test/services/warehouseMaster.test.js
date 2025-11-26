const assert = require("assert");
const app = require("../../src/app");

describe("warehouseMaster service", () => {
  let thisService;
  let warehouseMasterCreated;

  beforeEach(async () => {
    thisService = await app.service("warehouseMaster");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (warehouseMaster)");
  });

  describe("#create", () => {
    const options = {"name":"new value","location":"new value"};

    beforeEach(async () => {
      warehouseMasterCreated = await thisService.create(options);
    });

    it("should create a new warehouseMaster", () => {
      assert.strictEqual(warehouseMasterCreated.name, options.name);
assert.strictEqual(warehouseMasterCreated.location, options.location);
    });
  });

  describe("#get", () => {
    it("should retrieve a warehouseMaster by ID", async () => {
      const retrieved = await thisService.get(warehouseMasterCreated._id);
      assert.strictEqual(retrieved._id, warehouseMasterCreated._id);
    });
  });

  describe("#update", () => {
    let warehouseMasterUpdated;
    const options = {"name":"updated value","location":"updated value"};

    beforeEach(async () => {
      warehouseMasterUpdated = await thisService.update(warehouseMasterCreated._id, options);
    });

    it("should update an existing warehouseMaster ", async () => {
      assert.strictEqual(warehouseMasterUpdated.name, options.name);
assert.strictEqual(warehouseMasterUpdated.location, options.location);
    });
  });

  describe("#delete", () => {
  let warehouseMasterDeleted;
    beforeEach(async () => {
      warehouseMasterDeleted = await thisService.remove(warehouseMasterCreated._id);
    });

    it("should delete a warehouseMaster", async () => {
      assert.strictEqual(warehouseMasterDeleted._id, warehouseMasterCreated._id);
    });
  });
});