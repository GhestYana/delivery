import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default Leaflet marker icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const courierIcon = (vehicle) => new L.DivIcon({
  html: `<div style="background-color: ${vehicle === 'free' ? '#48cae4' : '#0077b6'}; 
              color: white; border-radius: 50%; width: 20px; height: 20px; 
              display: flex; align-items: center; justify-content: center; 
              font-size: 10px; border: 2px solid white;">
              ${vehicle[0].toUpperCase()}
         </div>`,
  className: 'custom-courier-icon',
  iconSize: [24, 24]
});

const orderIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const MapEvents = ({ onMapClick }) => {
  useMapEvents({
    click(e) {
      if (onMapClick) onMapClick(e.latlng);
    },
  });
  return null;
};

const MapLeaflet = ({ orders, couriers, onMapClick }) => {
  const position = [47.8388, 35.1396]; // Zaporizhzhia Center

  return (
    <div style={{ height: '500px', width: '100%', borderRadius: '8px', overflow: 'hidden', border: '2px solid #1e6091' }}>
      <MapContainer center={position} zoom={12} style={{ height: '100%', width: '100%' }}>
        <MapEvents onMapClick={onMapClick} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {couriers.map(courier => (
          (courier.location && courier.location.lat) &&
          <Marker
            key={`c-${courier.id}`}
            position={[courier.location.lat, courier.location.lng]}
            icon={courierIcon(courier.vehicle || 'walker')}
          >
            <Popup>
              <strong>{courier.name}</strong><br />
              {courier.vehicle}<br />
              Capacity: {courier.maxCapacity}kg<br />
              Status: {courier.status}
            </Popup>
          </Marker>
        ))}

        {orders.map(order => (
          (order.pickupLocation && order.pickupLocation.lat) &&
          <Marker
            key={`o-${order.id}`}
            position={[order.pickupLocation.lat, order.pickupLocation.lng]}
            icon={orderIcon}
          >
            <Popup>
              <strong>Order #{order.id}</strong><br />
              Weight: {order.weight}kg<br />
              Status: {order.status}
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapLeaflet;
