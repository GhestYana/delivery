class Order {
  constructor(id, pickupLocation, deliveryLocation, weight) {
    this.id = id;
    this.pickupLocation = pickupLocation; // { lat, lng }
    this.deliveryLocation = deliveryLocation; // { lat, lng }
    this.weight = weight || 1; // Default 1kg
    this.status = 'pending'; // 'pending', 'assigned', 'delivered'
    this.assignedCourierId = null;
    this.createdAt = new Date();
  }
}

module.exports = Order;
