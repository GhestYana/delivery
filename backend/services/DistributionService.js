const courierService = require('./CourierService');
const orderService = require('./OrderService');

class DistributionService {

  constructor() {
    this.courierService = courierService;
    this.orderService = orderService;
    this.pendingQueue = []; // Queue for unassigned orders
  }

  // Calculate simple Euclidean distance between two points {x, y}
  calculateDistance(loc1, loc2) {
    const R = 6371e3; // Earth radius in meters
    const phi1 = loc1.lat * Math.PI / 180;
    const phi2 = loc2.lat * Math.PI / 180;
    const deltaPhi = (loc2.lat - loc1.lat) * Math.PI / 180;
    const deltaLambda = (loc2.lng - loc1.lng) * Math.PI / 180;

    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) *
      Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // Distance in meters
  }

  findBestCourierForOrder(order) {
    // 1. Find all available couriers who can carry the order weight
    // console.log(`Distributing Order ${order.id} (Weight: ${order.weight})`);

    const validCouriers = this.courierService.getAllCouriers().filter(c =>
      c.status === 'Free' &&
      c.maxCapacity >= order.weight &&
      c.location && typeof c.location.lat === 'number' && typeof c.location.lng === 'number'
    );

    if (validCouriers.length === 0) {
      console.log(`No couriers available. Adding Order ${order.id} to queue.`);
      this.pendingQueue.push(order);
      return null;
    }

    // 2. Find best courier (Strict Nearest Neighbor)
    // Sort by distance first
    const candidates = validCouriers.map(c => ({
      courier: c,
      distance: this.calculateDistance(order.pickupLocation, c.location)
    })).sort((a, b) => a.distance - b.distance);

    const bestCourier = candidates[0].courier;

    console.log(`Assigned Order ${order.id} to Courier ${bestCourier.name} (Dist: ${candidates[0].distance.toFixed(0)}m)`);

    return bestCourier;
  }

  // Called when a courier finishes an order
  completeOrder(courierId) {
    const courier = this.courierService.getAllCouriers().find(c => c.id === parseInt(courierId));
    if (!courier) return { success: false, message: 'Courier not found' };

    courier.status = 'Free';
    courier.completedOrdersToday = (courier.completedOrdersToday || 0) + 1;
    console.log(`Courier ${courier.name} completed order. Total today: ${courier.completedOrdersToday}`);

    this.checkQueue(courier);
    return { success: true, courier };
  }

  checkQueue(courier) {
    if (this.pendingQueue.length === 0) return;

    // Find first order in queue that this courier can take
    const orderIndex = this.pendingQueue.findIndex(o => courier.maxCapacity >= o.weight);

    if (orderIndex !== -1) {
      const order = this.pendingQueue.splice(orderIndex, 1)[0];
      console.log(`Assigning queued Order ${order.id} to freed Courier ${courier.name}`);

      this.assignOrderToCourier(order, courier);
    }
  }

  assignOrderToCourier(order, courier) {
    orderService.updateOrder(order.id, {
      assignedCourierId: courier.id,
      status: 'assigned'
    });
    courierService.updateStatus(courier.id, 'Busy');
  }

  // Main distribution method
  distributeOrder(orderId) {
    const order = orderService.getOrderById(orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    if (order.status !== 'pending') {
      return null; // Already assigned or delivered
    }

    // 3. Assign nearest courier
    const courier = this.findBestCourierForOrder(order);

    if (courier) {
      this.assignOrderToCourier(order, courier);
      return {
        success: true,
        order: order,
        courier: courier
      };
    }

    // Return status “No couriers available” (but it might be in queue now)
    return {
      success: false,
      message: 'No couriers available, added to queue'
    };
  }

  // Bulk distribution (optional)
  distributeAllPending() {
    const pendingOrders = orderService.getAllOrders().filter(o => o.status === 'pending');
    const results = [];

    for (const order of pendingOrders) {
      // Don't redistribute if already in queue
      if (!this.pendingQueue.includes(order)) {
        results.push(this.distributeOrder(order.id));
      }
    }

    return results;
  }
}

module.exports = new DistributionService();
