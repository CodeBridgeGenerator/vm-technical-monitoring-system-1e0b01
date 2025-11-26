const assert = require("assert");
const app = require("../../src/app");

describe("sampleDetails service", () => {
  let thisService;
  let sampleDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("sampleDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (sampleDetails)");
  });

  describe("#create", () => {
    const options = {"sourceWarehouse":"aasdfasdfasdfadsfadfa","partNumber":"aasdfasdfasdfadsfadfa","quantity":23,"associatedNumber":"new value","affectiveDate":1764160736906};

    beforeEach(async () => {
      sampleDetailCreated = await thisService.create(options);
    });

    it("should create a new sampleDetail", () => {
      assert.strictEqual(sampleDetailCreated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(sampleDetailCreated.partNumber, options.partNumber);
assert.strictEqual(sampleDetailCreated.quantity, options.quantity);
assert.strictEqual(sampleDetailCreated.associatedNumber, options.associatedNumber);
assert.strictEqual(sampleDetailCreated.affectiveDate, options.affectiveDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a sampleDetail by ID", async () => {
      const retrieved = await thisService.get(sampleDetailCreated._id);
      assert.strictEqual(retrieved._id, sampleDetailCreated._id);
    });
  });

  describe("#update", () => {
    let sampleDetailUpdated;
    const options = {"sourceWarehouse":"345345345345345345345","partNumber":"345345345345345345345","quantity":100,"associatedNumber":"updated value","affectiveDate":null};

    beforeEach(async () => {
      sampleDetailUpdated = await thisService.update(sampleDetailCreated._id, options);
    });

    it("should update an existing sampleDetail ", async () => {
      assert.strictEqual(sampleDetailUpdated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(sampleDetailUpdated.partNumber, options.partNumber);
assert.strictEqual(sampleDetailUpdated.quantity, options.quantity);
assert.strictEqual(sampleDetailUpdated.associatedNumber, options.associatedNumber);
assert.strictEqual(sampleDetailUpdated.affectiveDate, options.affectiveDate);
    });
  });

  describe("#delete", () => {
  let sampleDetailDeleted;
    beforeEach(async () => {
      sampleDetailDeleted = await thisService.remove(sampleDetailCreated._id);
    });

    it("should delete a sampleDetail", async () => {
      assert.strictEqual(sampleDetailDeleted._id, sampleDetailCreated._id);
    });
  });
});