const assert = require("assert");
const app = require("../../src/app");

describe("disposalDetails service", () => {
  let thisService;
  let disposalDetailCreated;

  beforeEach(async () => {
    thisService = await app.service("disposalDetails");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (disposalDetails)");
  });

  describe("#create", () => {
    const options = {"sourceWarehouse":"aasdfasdfasdfadsfadfa","partNumber":"aasdfasdfasdfadsfadfa","quantity":23,"associatedNumber":"new value","affectiveDate":1764160736950};

    beforeEach(async () => {
      disposalDetailCreated = await thisService.create(options);
    });

    it("should create a new disposalDetail", () => {
      assert.strictEqual(disposalDetailCreated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(disposalDetailCreated.partNumber, options.partNumber);
assert.strictEqual(disposalDetailCreated.quantity, options.quantity);
assert.strictEqual(disposalDetailCreated.associatedNumber, options.associatedNumber);
assert.strictEqual(disposalDetailCreated.affectiveDate, options.affectiveDate);
    });
  });

  describe("#get", () => {
    it("should retrieve a disposalDetail by ID", async () => {
      const retrieved = await thisService.get(disposalDetailCreated._id);
      assert.strictEqual(retrieved._id, disposalDetailCreated._id);
    });
  });

  describe("#update", () => {
    let disposalDetailUpdated;
    const options = {"sourceWarehouse":"345345345345345345345","partNumber":"345345345345345345345","quantity":100,"associatedNumber":"updated value","affectiveDate":null};

    beforeEach(async () => {
      disposalDetailUpdated = await thisService.update(disposalDetailCreated._id, options);
    });

    it("should update an existing disposalDetail ", async () => {
      assert.strictEqual(disposalDetailUpdated.sourceWarehouse, options.sourceWarehouse);
assert.strictEqual(disposalDetailUpdated.partNumber, options.partNumber);
assert.strictEqual(disposalDetailUpdated.quantity, options.quantity);
assert.strictEqual(disposalDetailUpdated.associatedNumber, options.associatedNumber);
assert.strictEqual(disposalDetailUpdated.affectiveDate, options.affectiveDate);
    });
  });

  describe("#delete", () => {
  let disposalDetailDeleted;
    beforeEach(async () => {
      disposalDetailDeleted = await thisService.remove(disposalDetailCreated._id);
    });

    it("should delete a disposalDetail", async () => {
      assert.strictEqual(disposalDetailDeleted._id, disposalDetailCreated._id);
    });
  });
});