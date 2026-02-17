import React, { useState, useEffect } from 'react';
import MapGrid from './components/MapGrid';
import ControlPanel from './components/ControlPanel';
import StatusList from './components/StatusList';
import './App.css';

function App() {
  const [couriers, setCouriers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      const [couriersRes, ordersRes] = await Promise.all([
        fetch('/api/couriers'),
        fetch('/api/orders')
      ]);

      if (!couriersRes.ok || !ordersRes.ok) {
        throw new Error(`API Error: ${couriersRes.status} ${ordersRes.status}`);
      }

      const couriersData = await couriersRes.json();
      const ordersData = await ordersRes.json();

      setCouriers(Array.isArray(couriersData) ? couriersData : []);
      setOrders(Array.isArray(ordersData) ? ordersData : []);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000); // Poll every 2 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Delivery Distribution Core</h1>
      </header>

      <main className="app-content">
        <div className="left-panel">
          <ControlPanel onUpdate={fetchData} />
          <StatusList couriers={couriers} />
        </div>

        <div className="right-panel">
          <h3>Live Map (20x20)</h3>
          <MapGrid orders={orders} couriers={couriers} />

          <div style={{ marginTop: '20px' }}>
            <h4>Pending Orders</h4>
            <ul>
              {orders.filter(o => o.status === 'pending').map(o => (
                <li key={o.id}>
                  Order #{o.id} at ({o.pickupLocation.x}, {o.pickupLocation.y})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
