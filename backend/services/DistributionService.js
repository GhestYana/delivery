const courierService = require('./CourierService');
const orderService = require('./OrderService');

class DistributionService {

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
    console.log(`Distributing Order ${order.id} (Weight: ${order.weight})`);

    const validCouriers = this.courierService.getAllCouriers().filter(c => {
      console.log(`Checking Courier ${c.id} (Vehicle: ${c.vehicle}, Capacity: ${c.maxCapacity}, Status: ${c.status})`);
      return c.status === 'Free' && c.maxCapacity >= order.weight;
    });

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
