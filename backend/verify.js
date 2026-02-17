const courierService = require('./services/CourierService');
const orderService = require('./services/OrderService');
const distributionService = require('./services/DistributionService');

console.log('--- Starting Verification ---');

// 1. Create Couriers
const courier1 = courierService.createCourier('Courier 1', { lat: 0, lng: 0 }); // At center
const courier2 = courierService.createCourier('Courier 2', { lat: 10, lng: 10 }); // Far away

console.log('Created Couriers:', courier1, courier2);

// 2. Create Order
const order = orderService.createOrder({ lat: 1, lng: 1 }, { lat: 5, lng: 5 }); // Near center
console.log('Created Order:', order);

// 3. Distribute
console.log('--- Distributing Order ---');
const result = distributionService.distributeOrder(order.id);

console.log('Distribution Result:', result);

// 4. Verify
if (result.success && result.courier.id === courier1.id) {
  console.log('PASSED: Order assigned to nearest courier (Courier 1)');
} else {
  console.log('FAILED: Order not assigned correctly');
  console.log('Expected Courier 1, got:', result.courier ? result.courier.name : 'None');
}

// 5. Verify status updates
console.log('Order Status:', order.status);
console.log('Courier 1 Status:', courier1.status);
