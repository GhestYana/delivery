const courierService = require('./CourierService');
const orderService = require('./OrderService');

class DistributionService {

  // Calculate simple Euclidean distance between two points {lat, lng}
  calculateDistance(loc1, loc2) {
    const dx = loc1.lat - loc2.lat;
    const dy = loc1.lng - loc2.lng;
    return Math.sqrt(dx * dx + dy * dy);
  }

  findBestCourierForOrder(order) {
    const availableCouriers = courierService.getAllCouriers().filter(c => c.status === 'available');

    if (availableCouriers.length === 0) {
      return null;
    }

    let bestCourier = null;
    let minDistance = Infinity;

    for (const courier of availableCouriers) {
      const distance = this.calculateDistance(order.pickupLocation, courier.location);
      if (distance < minDistance) {
        minDistance = distance;
        bestCourier = courier;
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

    const courier = this.findBestCourierForOrder(order);

    if (courier) {
      // Assign courier
      orderService.updateOrder(order.id, {
        assignedCourierId: courier.id,
        status: 'assigned'
      });

      courierService.updateStatus(courier.id, 'busy');

      return {
        success: true,
        order: order,
        courier: courier
      };
    }

    return {
      success: false,
      message: 'No couriers available'
    };
  }

  // Bulk distribution (optional, for demo)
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
