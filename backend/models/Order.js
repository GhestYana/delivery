```javascript
class Order {
  constructor(id, pickupLocation, deliveryLocation, weight) {
    this.id = id;
    this.pickupLocation = pickupLocation; // { x, y } (Restaurant location)
    this.deliveryLocation = deliveryLocation; // { x, y }
    this.weight = weight || 1; // Default 1kg
    this.status = 'pending'; // 'pending', 'assigned', 'delivered'
    this.assignedCourierId = null;
    this.createdAt = new Date();
  }
}

module.exports = Order;
```
