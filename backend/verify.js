const courierService = require('./services/CourierService');
const orderService = require('./services/OrderService');
const distributionService = require('./services/DistributionService');

console.log('--- Starting Verification (Refined Logic) ---');

// 1. Create Couriers with X/Y locations and Free status
const courier1 = courierService.createCourier('Courier 1', { x: 0, y: 0 }); // Center
const courier2 = courierService.createCourier('Courier 2', { x: 10, y: 10 }); // Far

console.log('Created Couriers:', courier1, courier2);

// 2. Create Order with X/Y locations
const order = orderService.createOrder({ x: 1, y: 1 }, { x: 5, y: 5 }); // Near center
console.log('Created Order:', order);

// 3. Distribute
console.log('--- Distributing Order ---');
const result = distributionService.distributeOrder(order.id);

console.log('Distribution Result:', JSON.stringify(result, null, 2));

// 4. Verify Logic
if (result.success && result.courier.id === courier1.id) {
  console.log('PASSED: Order assigned to nearest courier (Courier 1)');
} else {
  console.log('FAILED: Order not assigned correctly');
}

// 5. Verify Status Changes
console.log('Order Status:', order.status);
console.log('Courier 1 Status:', courier1.status);

if (courier1.status === 'Busy') {
  console.log('PASSED: Courier status changed to Busy');
} else {
  console.log('FAILED: Courier status is', courier1.status);
}

// 6. Test "No couriers available"
console.log('--- Testing No Couriers Available ---');
const order2 = orderService.createOrder({ x: 2, y: 2 }, { x: 6, y: 6 });
const result2 = distributionService.distributeOrder(order2.id);
// Should assign Courier 2 or fail if courier 2 is too far? No, courier 2 is Free. 
// Distance (2,2) to (10,10) is ~11.3
// Distance (2,2) to (0,0) is ~2.8 (but Courier 1 is Busy)

console.log('Distribution Result 2:', JSON.stringify(result2, null, 2));
if (result2.success && result2.courier.id === courier2.id) {
  console.log('PASSED: Assigned to remaining free courier (Courier 2)');
} else {
  console.log('FAILED: Should assign to Courier 2');
}

// Now both busy. Test 3rd order.
const order3 = orderService.createOrder({ x: 0, y: 0 }, { x: 1, y: 1 });
const result3 = distributionService.distributeOrder(order3.id);
console.log('Distribution Result 3:', JSON.stringify(result3, null, 2));

if (!result3.success && result3.message === 'No couriers available') {
  console.log('PASSED: Correctly returned "No couriers available"');
} else {
  console.log('FAILED: Should return no couriers available');
}
