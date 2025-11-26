const assert = require("assert");
const app = require("../../src/app");

describe("jobStations service", () => {
  let thisService;
  let jobStationCreated;

  beforeEach(async () => {
    thisService = await app.service("jobStations");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (jobStations)");
  });

  describe("#create", () => {
    const options = {"name":"new value","description":"new value"};

    beforeEach(async () => {
      jobStationCreated = await thisService.create(options);
    });

    it("should create a new jobStation", () => {
      assert.strictEqual(jobStationCreated.name, options.name);
assert.strictEqual(jobStationCreated.description, options.description);
    });
  });

  describe("#get", () => {
    it("should retrieve a jobStation by ID", async () => {
      const retrieved = await thisService.get(jobStationCreated._id);
      assert.strictEqual(retrieved._id, jobStationCreated._id);
    });
  });

  describe("#update", () => {
    let jobStationUpdated;
    const options = {"name":"updated value","description":"updated value"};

    beforeEach(async () => {
      jobStationUpdated = await thisService.update(jobStationCreated._id, options);
    });

    it("should update an existing jobStation ", async () => {
      assert.strictEqual(jobStationUpdated.name, options.name);
assert.strictEqual(jobStationUpdated.description, options.description);
    });
  });

  describe("#delete", () => {
  let jobStationDeleted;
    beforeEach(async () => {
      jobStationDeleted = await thisService.remove(jobStationCreated._id);
    });

    it("should delete a jobStation", async () => {
      assert.strictEqual(jobStationDeleted._id, jobStationCreated._id);
    });
  });
});