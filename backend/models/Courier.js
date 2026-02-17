class Courier {
  constructor(id, name, location, vehicle, maxCapacity) {
    this.id = id;
    this.name = name;
    this.location = location; // { lat, lng }
    this.vehicle = vehicle || 'walker'; // walker, bicycle, car
    this.maxCapacity = maxCapacity || 5; // 5, 15, 50
    this.status = 'Free'; // 'Free', 'Busy'
    this.completedOrdersToday = 0; // Fairness counter
  }
}

module.exports = Courier;
