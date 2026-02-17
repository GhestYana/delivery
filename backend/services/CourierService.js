const Courier = require('../models/Courier');

class CourierService {
  constructor() {
    this.couriers = [];
    this.nextId = 1;
  }

  createCourier(name, location) {
    const courier = new Courier(this.nextId++, name, location);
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
