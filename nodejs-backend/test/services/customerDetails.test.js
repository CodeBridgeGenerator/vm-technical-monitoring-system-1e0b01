const assert = require("assert");
const app = require("../../src/app");

describe("customerDetails service", () => {
  let thisService;
  let customerDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("customerDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (customerDetails)");
  });

  describe("#create", () => {
    const options = {"customerNo":"new value","name":"new value","phoneNo":"new value","agentName":"new value","address":"new value"};

    beforeEach(async () => {
      customerDetailCreated = await thisService.create(options);
    });

    it("should create a new customerDetail", () => {
      assert.strictEqual(customerDetailCreated.customerNo, options.customerNo);
assert.strictEqual(customerDetailCreated.name, options.name);
assert.strictEqual(customerDetailCreated.phoneNo, options.phoneNo);
assert.strictEqual(customerDetailCreated.agentName, options.agentName);
assert.strictEqual(customerDetailCreated.address, options.address);
    });
  });

  describe("#get", () => {
    it("should retrieve a customerDetail by ID", async () => {
      const retrieved = await thisService.get(customerDetailCreated._id);
      assert.strictEqual(retrieved._id, customerDetailCreated._id);
    });
  });

  describe("#update", () => {
    let customerDetailUpdated;
    const options = {"customerNo":"updated value","name":"updated value","phoneNo":"updated value","agentName":"updated value","address":"updated value"};

    beforeEach(async () => {
      customerDetailUpdated = await thisService.update(customerDetailCreated._id, options);
    });

    it("should update an existing customerDetail ", async () => {
      assert.strictEqual(customerDetailUpdated.customerNo, options.customerNo);
assert.strictEqual(customerDetailUpdated.name, options.name);
assert.strictEqual(customerDetailUpdated.phoneNo, options.phoneNo);
assert.strictEqual(customerDetailUpdated.agentName, options.agentName);
assert.strictEqual(customerDetailUpdated.address, options.address);
    });
  });

  describe("#delete", () => {
  let customerDetailDeleted;
    beforeEach(async () => {
      customerDetailDeleted = await thisService.remove(customerDetailCreated._id);
    });

    it("should delete a customerDetail", async () => {
      assert.strictEqual(customerDetailDeleted._id, customerDetailCreated._id);
    });
  });
});