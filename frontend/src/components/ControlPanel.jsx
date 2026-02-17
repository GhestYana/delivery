import React, { useState, useEffect } from 'react';

const ControlPanel = ({ onUpdate, mapClickLocation }) => {
  const [courierName, setCourierName] = useState('');
  const [fillMode, setFillMode] = useState('courier'); // 'courier' | 'order'

  // Random start around Zaporizhzhia center
  const [courierLat, setCourierLat] = useState('47.8388');
  const [courierLng, setCourierLng] = useState('35.1396');
  const [vehicle, setVehicle] = useState('walker');

  const [orderLat, setOrderLat] = useState('47.8400');
  const [orderLng, setOrderLng] = useState('35.1400');
  const [weight, setWeight] = useState(1);

  useEffect(() => {
    if (mapClickLocation) {
      if (fillMode === 'courier') {
        setCourierLat(mapClickLocation.lat.toFixed(6));
        setCourierLng(mapClickLocation.lng.toFixed(6));
      } else {
        setOrderLat(mapClickLocation.lat.toFixed(6));
        setOrderLng(mapClickLocation.lng.toFixed(6));
      }
    }
  }, [mapClickLocation, fillMode]);

  const createCourier = async (e) => {
    e.preventDefault();
    await fetch('/api/couriers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: courierName,
        location: { lat: parseFloat(courierLat), lng: parseFloat(courierLng) },
        vehicle
      })
    });
    setCourierName('');
    onUpdate();
  };

  const createOrder = async (e) => {
    e.preventDefault();
    await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        pickupLocation: { lat: parseFloat(orderLat), lng: parseFloat(orderLng) },
        deliveryLocation: { lat: 47.8500, lng: 35.1200 }, // Default dest
        weight: parseInt(weight)
      })
    });
    onUpdate();
  };

  const distributeAll = async () => {
    await fetch('/api/distribute-all', { method: 'POST' });
    onUpdate();
  };

  return (
    <div style={{
      padding: '20px',
      border: '1px solid #1e6091',
      backgroundColor: '#023e8a22', // Semi-transparent blue
      borderRadius: '8px',
      marginBottom: '20px'
    }}>
      <h3>Панель Керування</h3>

      <div style={{ marginBottom: '15px', color: '#fff' }}>
        <span>Клік по карті заповнює: </span>
        <label style={{ marginLeft: '10px' }}>
          <input
            type="radio"
            name="fillMode"
            value="courier"
            checked={fillMode === 'courier'}
            onChange={() => setFillMode('courier')}
          /> Кур'єр
        </label>
        <label style={{ marginLeft: '10px' }}>
          <input
            type="radio"
            name="fillMode"
            value="order"
            checked={fillMode === 'order'}
            onChange={() => setFillMode('order')}
          /> Замовлення
        </label>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Новий Кур'єр</h4>
        <form onSubmit={createCourier} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            placeholder="Ім'я"
            value={courierName}
            onChange={e => setCourierName(e.target.value)}
            required
            style={{ minWidth: '100px', flex: 1 }}
          />
          <input
            type="number"
            placeholder="Lat"
            value={courierLat}
            onChange={e => setCourierLat(e.target.value)}
            style={{ width: '80px' }}
            step="0.0001"
            required
          />
          <input
            type="number"
            placeholder="Lng"
            value={courierLng}
            onChange={e => setCourierLng(e.target.value)}
            style={{ width: '80px' }}
            step="0.0001"
            required
          />
          <select value={vehicle} onChange={e => setVehicle(e.target.value)} style={{ padding: '8px', borderRadius: '4px', backgroundColor: '#0d1b2a', color: 'white', border: '1px solid #1b263b' }}>
            <option value="walker">Пішохід (5кг)</option>
            <option value="bicycle">Велосипед (15кг)</option>
            <option value="car">Авто (50кг)</option>
          </select>
          <button type="submit" style={{ whiteSpace: 'nowrap' }}>Додати</button>
        </form>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>Нове Замовлення</h4>
        <form onSubmit={createOrder} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span>Звідки:</span>
            <input
              type="number"
              placeholder="Lat"
              value={orderLat}
              onChange={e => setOrderLat(e.target.value)}
              style={{ width: '80px' }}
              step="0.0001"
              required
            />
            <input
              type="number"
              placeholder="Lng"
              value={orderLng}
              onChange={e => setOrderLng(e.target.value)}
              style={{ width: '80px' }}
              step="0.0001"
              required
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            <span>Вага:</span>
            <input
              type="number"
              placeholder="кг"
              value={weight}
              onChange={e => setWeight(e.target.value)}
              style={{ width: '60px' }}
              min="1"
            />
          </div>
          <button type="submit" style={{ whiteSpace: 'nowrap' }}>Створити</button>
        </form>
      </div>

      <div>
        <button onClick={distributeAll} style={{ backgroundColor: '#007bff', color: 'white', padding: '10px', width: '100%' }}>
          Розподілити всі замовлення
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
