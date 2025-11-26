const assert = require("assert");
const app = require("../../src/app");

describe("irmsDeliveryOrders service", () => {
  let thisService;
  let irmsDeliveryOrderCreated;

  beforeEach(async () => {
    thisService = await app.service("irmsDeliveryOrders");
  });

  it("registered the service", () => {
    assert.ok(thisService, "Registered the service (irmsDeliveryOrders)");
  });

  describe("#create", () => {
    const options = {"purchaseOrder":"aasdfasdfasdfadsfadfa","deliveryOrderId":"new value"};

    beforeEach(async () => {
      irmsDeliveryOrderCreated = await thisService.create(options);
    });

    it("should create a new irmsDeliveryOrder", () => {
      assert.strictEqual(irmsDeliveryOrderCreated.purchaseOrder, options.purchaseOrder);
assert.strictEqual(irmsDeliveryOrderCreated.deliveryOrderId, options.deliveryOrderId);
    });
  });

  describe("#get", () => {
    it("should retrieve a irmsDeliveryOrder by ID", async () => {
      const retrieved = await thisService.get(irmsDeliveryOrderCreated._id);
      assert.strictEqual(retrieved._id, irmsDeliveryOrderCreated._id);
    });
  });

  describe("#update", () => {
    let irmsDeliveryOrderUpdated;
    const options = {"purchaseOrder":"345345345345345345345","deliveryOrderId":"updated value"};

    beforeEach(async () => {
      irmsDeliveryOrderUpdated = await thisService.update(irmsDeliveryOrderCreated._id, options);
    });

    it("should update an existing irmsDeliveryOrder ", async () => {
      assert.strictEqual(irmsDeliveryOrderUpdated.purchaseOrder, options.purchaseOrder);
assert.strictEqual(irmsDeliveryOrderUpdated.deliveryOrderId, options.deliveryOrderId);
    });
  });

  describe("#delete", () => {
  let irmsDeliveryOrderDeleted;
    beforeEach(async () => {
      irmsDeliveryOrderDeleted = await thisService.remove(irmsDeliveryOrderCreated._id);
    });

    it("should delete a irmsDeliveryOrder", async () => {
      assert.strictEqual(irmsDeliveryOrderDeleted._id, irmsDeliveryOrderCreated._id);
    });
  });
});