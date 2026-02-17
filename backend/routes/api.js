const express = require('express');
const router = express.Router();
const orderService = require('../services/OrderService');
const courierService = require('../services/CourierService');
const distributionService = require('../services/DistributionService');

// Order Routes
router.post('/orders', (req, res) => {
  const { pickupLocation, deliveryLocation } = req.body;
  const order = orderService.createOrder(pickupLocation, deliveryLocation);
  res.status(201).json(order);
});

router.get('/orders', (req, res) => {
  res.json(orderService.getAllOrders());
});

// Courier Routes
router.post('/couriers', (req, res) => {
  const { name, location } = req.body;
  const courier = courierService.createCourier(name, location);
  res.status(201).json(courier);
});

router.get('/couriers', (req, res) => {
  res.json(courierService.getAllCouriers());
});

// Distribution Routes
router.post('/distribute/:orderId', (req, res) => {
  const result = distributionService.distributeOrder(req.params.orderId);
  if (result) {
    if (result.success) {
      res.json(result);
    } else {
      res.status(404).json(result);
    }
  } else {
    res.status(400).json({ error: 'Order not suitable for distribution' });
  }
});

router.post('/distribute-all', (req, res) => {
  const results = distributionService.distributeAllPending();
  res.json(results);
});

module.exports = router;
