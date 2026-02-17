import React from 'react';

const StatusList = ({ couriers }) => {
  return (
    <div style={{
      border: '1px solid #1e6091',
      padding: '15px',
      backgroundColor: '#023e8a11',
      borderRadius: '8px'
    }}>
      <h3>Couriers</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {couriers.length === 0 ? <p>No couriers</p> : null}

        {couriers.map(courier => (
          <div
            key={courier.id}
            style={{
              padding: '10px',
              border: '1px solid #1b263b',
              borderRadius: '4px',
              backgroundColor: courier.status === 'Free' ? '#00b4d822' : '#78000022',
              color: '#e0e1dd'
            }}
          >
            <strong>{courier.name}</strong>
            <br />
            Status: <span style={{ color: courier.status === 'Free' ? '#48cae4' : '#ff6b6b' }}>{courier.status}</span>
            <br />
            Location: ({courier.location.x}, {courier.location.y})
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusList;
