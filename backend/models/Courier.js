class Courier {
  constructor(id, name, location) {
    this.id = id;
    this.name = name;
    this.location = location; // { lat, lng }
    this.status = 'available'; // 'available', 'busy'
  }
}

module.exports = Courier;
