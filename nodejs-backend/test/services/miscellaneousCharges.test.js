const assert = require("assert");
const app = require("../../src/app");

describe("miscellaneousCharges service", () => {
  let thisService;
  let miscellaneousChargeCreated;

  beforeEach(async () => {
    thisService = await app.service("miscellaneousCharges");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (miscellaneousCharges)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value","amount":23,"quotationNo":"aasdfasdfasdfadsfadfa"};

    beforeEach(async () => {
      miscellaneousChargeCreated = await thisService.create(options);
    });

    it("should create a new miscellaneousCharge", () => {
      assert.strictEqual(miscellaneousChargeCreated.name, options.name);
assert.strictEqual(miscellaneousChargeCreated.description, options.description);
assert.strictEqual(miscellaneousChargeCreated.amount, options.amount);
assert.strictEqual(miscellaneousChargeCreated.quotationNo, options.quotationNo);
    });
  });

  describe("#get", () => {
    it("should retrieve a miscellaneousCharge by ID", async () => {
      const retrieved = await thisService.get(miscellaneousChargeCreated._id);
      assert.strictEqual(retrieved._id, miscellaneousChargeCreated._id);
    });
  });

  describe("#update", () => {
    let miscellaneousChargeUpdated;
    const options = {"name":"updated value","description":"updated value","amount":100,"quotationNo":"345345345345345345345"};

    beforeEach(async () => {
      miscellaneousChargeUpdated = await thisService.update(miscellaneousChargeCreated._id, options);
    });

    it("should update an existing miscellaneousCharge ", async () => {
      assert.strictEqual(miscellaneousChargeUpdated.name, options.name);
assert.strictEqual(miscellaneousChargeUpdated.description, options.description);
assert.strictEqual(miscellaneousChargeUpdated.amount, options.amount);
assert.strictEqual(miscellaneousChargeUpdated.quotationNo, options.quotationNo);
    });
  });

  describe("#delete", () => {
  let miscellaneousChargeDeleted;
    beforeEach(async () => {
      miscellaneousChargeDeleted = await thisService.remove(miscellaneousChargeCreated._id);
    });

    it("should delete a miscellaneousCharge", async () => {
      assert.strictEqual(miscellaneousChargeDeleted._id, miscellaneousChargeCreated._id);
    });
  });
});