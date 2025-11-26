const assert = require("assert");
const app = require("../../src/app");

describe("memParts service", () => {
  let thisService;
  let memPartCreated;

  beforeEach(async () => {
    thisService = await app.service("memParts");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (memParts)");
  });

  describe("#create", () => {
    const options = {"item":"new value"};

    beforeEach(async () => {
      memPartCreated = await thisService.create(options);
    });

    it("should create a new memPart", () => {
      assert.strictEqual(memPartCreated.item, options.item);
    });
  });

  describe("#get", () => {
    it("should retrieve a memPart by ID", async () => {
      const retrieved = await thisService.get(memPartCreated._id);
      assert.strictEqual(retrieved._id, memPartCreated._id);
    });
  });

  describe("#update", () => {
    let memPartUpdated;
    const options = {"item":"updated value"};

    beforeEach(async () => {
      memPartUpdated = await thisService.update(memPartCreated._id, options);
    });

    it("should update an existing memPart ", async () => {
      assert.strictEqual(memPartUpdated.item, options.item);
    });
  });

  describe("#delete", () => {
  let memPartDeleted;
    beforeEach(async () => {
      memPartDeleted = await thisService.remove(memPartCreated._id);
    });

    it("should delete a memPart", async () => {
      assert.strictEqual(memPartDeleted._id, memPartCreated._id);
    });
  });
});