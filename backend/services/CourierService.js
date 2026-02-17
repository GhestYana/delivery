const Courier = require('../models/Courier');

class CourierService {
  constructor() {
    this.couriers = [];
    this.nextId = 1;
  }

  createCourier(name, location, vehicle) {
    let maxCapacity = 5;
    if (vehicle === 'bicycle') maxCapacity = 15;
    if (vehicle === 'car') maxCapacity = 50;

    const courier = new Courier(this.nextId++, name, location, vehicle, maxCapacity);
    this.couriers.push(courier);
    return courier;
  }

  getAllCouriers() {
    return this.couriers;
  }

  getCourierById(id) {
    return this.couriers.find(c => c.id === parseInt(id));
  }

  updateLocation(id, location) {
    const courier = this.getCourierById(id);
    if (courier) {
      courier.location = location;
      return courier;
    }
    return null;
  }

  updateStatus(id, status) {
    const courier = this.getCourierById(id);
    if (courier) {
      courier.status = status;
      return courier;
    }
    return null;
  }
}

module.exports = new CourierService();
