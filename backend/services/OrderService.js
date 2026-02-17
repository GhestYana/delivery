const Order = require('../models/Order');

class OrderService {
  constructor() {
    this.orders = [];
    this.nextId = 1;
  }

  createOrder(pickupLocation, deliveryLocation, weight) {
    const order = new Order(this.nextId++, pickupLocation, deliveryLocation, weight);
    this.orders.push(order);
    return order;
  }

  getAllOrders() {
    return this.orders;
  }

  getOrderById(id) {
    return this.orders.find(o => o.id === parseInt(id));
  }

  updateOrderStatus(id, status) {
    const order = this.getOrderById(id);
    if (order) {
      order.status = status;
      return order;
    }
    return null;
  }

  updateOrder(id, updates) {
    const order = this.getOrderById(id);
    if (order) {
      Object.assign(order, updates);
      return order;
    }
    return null;
  }
}

module.exports = new OrderService();
