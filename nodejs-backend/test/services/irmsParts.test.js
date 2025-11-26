const assert = require("assert");
const app = require("../../src/app");

describe("irmsParts service", () => {
  let thisService;
  let irmsPartCreated;

  beforeEach(async () => {
    thisService = await app.service("irmsParts");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (irmsParts)");
  });

  describe("#create", () => {
    const options = {"serialNo":"new value","itemNo":"new value","description":"new value"};

    beforeEach(async () => {
      irmsPartCreated = await thisService.create(options);
    });

    it("should create a new irmsPart", () => {
      assert.strictEqual(irmsPartCreated.serialNo, options.serialNo);
assert.strictEqual(irmsPartCreated.itemNo, options.itemNo);
assert.strictEqual(irmsPartCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a irmsPart by ID", async () => {
      const retrieved = await thisService.get(irmsPartCreated._id);
      assert.strictEqual(retrieved._id, irmsPartCreated._id);
    });
  });

  describe("#update", () => {
    let irmsPartUpdated;
    const options = {"serialNo":"updated value","itemNo":"updated value","description":"updated value"};

    beforeEach(async () => {
      irmsPartUpdated = await thisService.update(irmsPartCreated._id, options);
    });

    it("should update an existing irmsPart ", async () => {
      assert.strictEqual(irmsPartUpdated.serialNo, options.serialNo);
assert.strictEqual(irmsPartUpdated.itemNo, options.itemNo);
assert.strictEqual(irmsPartUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let irmsPartDeleted;
    beforeEach(async () => {
      irmsPartDeleted = await thisService.remove(irmsPartCreated._id);
    });

    it("should delete a irmsPart", async () => {
      assert.strictEqual(irmsPartDeleted._id, irmsPartCreated._id);
    });
  });
});