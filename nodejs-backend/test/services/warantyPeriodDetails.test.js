const assert = require("assert");
const app = require("../../src/app");

describe("warantyPeriodDetails service", () => {
  let thisService;
  let warantyPeriodDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("warantyPeriodDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (warantyPeriodDetails)");
  });

  describe("#create", () => {
    const options = {"name":"new value","period":"new value","quotationIndex":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      warantyPeriodDetailCreated = await thisService.create(options);
    });

    it("should create a new warantyPeriodDetail", () => {
      assert.strictEqual(warantyPeriodDetailCreated.name, options.name);
assert.strictEqual(warantyPeriodDetailCreated.period, options.period);
assert.strictEqual(warantyPeriodDetailCreated.quotationIndex, options.quotationIndex);
    });
  });

  describe("#get", () => {
    it("should retrieve a warantyPeriodDetail by ID", async () => {
      const retrieved = await thisService.get(warantyPeriodDetailCreated._id);
      assert.strictEqual(retrieved._id, warantyPeriodDetailCreated._id);
    });
  });

  describe("#update", () => {
    let warantyPeriodDetailUpdated;
    const options = {"name":"updated value","period":"updated value","quotationIndex":"345345345345345345345"};

    beforeEach(async () => {
      warantyPeriodDetailUpdated = await thisService.update(warantyPeriodDetailCreated._id, options);
    });

    it("should update an existing warantyPeriodDetail ", async () => {
      assert.strictEqual(warantyPeriodDetailUpdated.name, options.name);
assert.strictEqual(warantyPeriodDetailUpdated.period, options.period);
assert.strictEqual(warantyPeriodDetailUpdated.quotationIndex, options.quotationIndex);
    });
  });

  describe("#delete", () => {
  let warantyPeriodDetailDeleted;
    beforeEach(async () => {
      warantyPeriodDetailDeleted = await thisService.remove(warantyPeriodDetailCreated._id);
    });

    it("should delete a warantyPeriodDetail", async () => {
      assert.strictEqual(warantyPeriodDetailDeleted._id, warantyPeriodDetailCreated._id);
    });
  });
});