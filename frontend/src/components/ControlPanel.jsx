import React, { useState } from 'react';

const ControlPanel = ({ onUpdate }) => {
  const [courierName, setCourierName] = useState('');
  const [courierX, setCourierX] = useState(0);
  const [courierY, setCourierY] = useState(0);

  const [orderX, setOrderX] = useState(0);
  const [orderY, setOrderY] = useState(0);

  const createCourier = async (e) => {
    e.preventDefault();
    await fetch('/api/couriers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: courierName, location: { x: parseInt(courierX), y: parseInt(courierY) } })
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
        pickupLocation: { x: parseInt(orderX), y: parseInt(orderY) },
        deliveryLocation: { x: 0, y: 0 } // Default for now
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
      <h3>Control Panel</h3>

      <div style={{ marginBottom: '20px' }}>
        <h4>New Courier</h4>
        <form onSubmit={createCourier} style={{ display: 'flex', gap: '10px' }}>
          <input
            placeholder="Name"
            value={courierName}
            onChange={e => setCourierName(e.target.value)}
            required
          />
          <input
            type="number"
            placeholder="X"
            value={courierX}
            onChange={e => setCourierX(e.target.value)}
            style={{ width: '50px' }}
          />
          <input
            type="number"
            placeholder="Y"
            value={courierY}
            onChange={e => setCourierY(e.target.value)}
            style={{ width: '50px' }}
          />
          <button type="submit">Add Courier</button>
        </form>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <h4>New Order</h4>
        <form onSubmit={createOrder} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="number"
            placeholder="X"
            value={orderX}
            onChange={e => setOrderX(e.target.value)}
            style={{ width: '50px' }}
          />
          <input
            type="number"
            placeholder="Y"
            value={orderY}
            onChange={e => setOrderY(e.target.value)}
            style={{ width: '50px' }}
          />
          <button type="submit">Create Order</button>
        </form>
      </div>

      <div>
        <button onClick={distributeAll} style={{ backgroundColor: '#007bff', color: 'white', padding: '10px' }}>
          Distribute All Pending Orders
        </button>
      </div>
    </div>
  );
};

export default ControlPanel;
