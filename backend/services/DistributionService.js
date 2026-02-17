const courierService = require('./CourierService');
const orderService = require('./OrderService');

class DistributionService {

  // Calculate simple Euclidean distance between two points {x, y}
  calculateDistance(loc1, loc2) {
    const dx = loc1.x - loc2.x;
    const dy = loc1.y - loc2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  findBestCourierForOrder(order) {
    // 1. Find all available couriers who can carry the order weight
    const validCouriers = courierService.getAllCouriers().filter(c =>
      c.status === 'Free' && c.maxCapacity >= order.weight
    );

    if (validCouriers.length === 0) {
      return { success: false, message: `No suitable couriers available for weight ${order.weight}kg` };
    }

    // 2. Find the nearest one
    let nearestCourier = null;
    let minDistance = Infinity;

    for (const courier of validCouriers) {
      const distance = this.calculateDistance(order.pickupLocation, courier.location);
      if (distance < minDistance) {
        minDistance = distance;
        nearestCourier = courier;
      }
    }

    return bestCourier;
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
      // 4. Change status to Busy
      orderService.updateOrder(order.id, {
        assignedCourierId: courier.id,
        status: 'assigned'
      });

      courierService.updateStatus(courier.id, 'Busy');

      // 5. Return result
      return {
        success: true,
        order: order,
        courier: courier
      };
    }

    // Return status “No couriers available”
    return {
      success: false,
      message: 'No couriers available'
    };
  }

  // Bulk distribution (optional)
  distributeAllPending() {
    const pendingOrders = orderService.getAllOrders().filter(o => o.status === 'pending');
    const results = [];

    for (const order of pendingOrders) {
      results.push(this.distributeOrder(order.id));
    }

    return results;
  }
}

module.exports = new DistributionService();
