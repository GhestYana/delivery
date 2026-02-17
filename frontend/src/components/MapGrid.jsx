import React from 'react';

const MapGrid = ({ orders, couriers }) => {
  const gridSize = 20;
  const cellSize = 40; // Increased from 30

  // Helper to check if a cell has an item
  const getCellContent = (x, y) => {
    const courier = couriers.find(c => c.location.x === x && c.location.y === y);
    const order = orders.find(o => o.pickupLocation.x === x && o.pickupLocation.y === y && o.status === 'pending');

    if (courier) {
      return (
        <div
          title={`Courier: ${courier.name} (${courier.status})`}
          style={{
            backgroundColor: courier.status === 'Free' ? '#00d2ff' : '#ff4757', // Cyan for Free, Red for Busy
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            fontWeight: 'bold',
            fontSize: '12px',
            boxShadow: '0 0 10px rgba(0, 210, 255, 0.5)'
          }}
        >
          C{courier.id}
          <div style={{ fontSize: '8px', marginTop: '-2px' }}>{(courier.vehicle || '?')[0].toUpperCase()}</div>
        </div>
      );
    }

    if (order) {
      return (
        <div
          title={`Order: ${order.id} (${order.weight}kg)`}
          style={{
            backgroundColor: '#ffa502', // Orange
            width: '70%',
            height: '70%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            fontWeight: 'bold',
            color: '#000',
            borderRadius: '4px',
            boxShadow: '0 0 5px rgba(255, 165, 2, 0.6)'
          }}
        >
          O{order.id}
          <div style={{ fontSize: '7px' }}>{order.weight}kg</div>
        </div>
      );
    }

    return null;
  };

  const gridCells = [];
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      gridCells.push(
        <div
          key={`${x}-${y}`}
          style={{
            border: '1px solid #1e4a7a', // Blue-ish border
            backgroundColor: '#0d1b2a', // Dark blue cell background
            width: `${cellSize}px`,
            height: `${cellSize}px`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            borderRadius: '4px'
          }}
        >
          <span style={{
            position: 'absolute',
            fontSize: '8px',
            color: '#3e5c76',
            bottom: 2,
            right: 2
          }}>
            {x},{y}
          </span>
          {getCellContent(x, y)}
        </div>
      );
    }
  }

  return (
    <div style={{
      display: 'inline-grid', // inline-grid to fit content
      gridTemplateColumns: `repeat(${gridSize}, ${cellSize}px)`,
      gap: '4px', // Increased gap
      border: '2px solid #415a77',
      padding: '15px',
      backgroundColor: '#001219', // Very dark blue grid background
      borderRadius: '8px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)'
    }}>
      {gridCells}
    </div>
  );
};

export default MapGrid;
