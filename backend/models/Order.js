class Order {
  constructor(id, pickupLocation, deliveryLocation) {
    this.id = id;
    this.pickupLocation = pickupLocation; // { lat, lng }
    this.deliveryLocation = deliveryLocation; // { lat, lng }
    this.status = 'pending'; // 'pending', 'assigned', 'delivered'
    this.assignedCourierId = null;
    this.createdAt = new Date();
  }
}

module.exports = Order;
