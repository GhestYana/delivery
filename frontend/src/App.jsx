import React, { useState, useEffect } from 'react';
import MapLeaflet from './components/MapLeaflet';
import ControlPanel from './components/ControlPanel';
import StatusList from './components/StatusList';
import './App.css';

function App() {
  const [couriers, setCouriers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [mapClickLocation, setMapClickLocation] = useState(null);

  const fetchData = async () => {
    try {
      const ordersRes = await fetch('/api/orders');
      const couriersRes = await fetch('/api/couriers');
      setOrders(await ordersRes.json());
      setCouriers(await couriersRes.json());
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 2000); // Poll every 2s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Ядро Розподілу Доставки</h1>
      </header>

      <main className="app-content">
        <div className="left-panel">
          <ControlPanel onUpdate={fetchData} mapClickLocation={mapClickLocation} />
          <StatusList couriers={couriers} />
        </div>

        <div className="right-panel">
          <h3>Мапа Запоріжжя</h3>
          <MapLeaflet orders={orders} couriers={couriers} onMapClick={setMapClickLocation} />

          <div style={{ marginTop: '20px' }}>
            <h4>Очікують виконання</h4>
            <ul>
              {orders.filter(o => o.status === 'pending').map(o => (
                <li key={o.id}>
                  Замовлення #{o.id} в точці ({o.pickupLocation.lat?.toFixed(4)}, {o.pickupLocation.lng?.toFixed(4)}), вага {o.weight}кг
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
