const StatusList = ({ couriers, onComplete }) => {

  const completeOrder = (id) => {
    if (onComplete) onComplete(id);
  };

  return (
    <div style={{
      border: '1px solid #1e6091',
      padding: '15px',
      backgroundColor: '#023e8a11',
      borderRadius: '8px'
    }}>
      <h3>Кур'єри</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        {couriers.length === 0 ? <p>Немає кур'єрів</p> : null}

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
            <strong>{courier.name}</strong> ({courier.vehicle})
            <br />
            Stats: {courier.maxCapacity}kg max | Done: {courier.completedOrdersToday || 0}
            <br />
            Статус: <span style={{ color: courier.status === 'Free' ? '#48cae4' : '#ff6b6b' }}>
              {courier.status === 'Free' ? 'Вільний' : 'Зайнятий'}
            </span>
            {courier.status === 'Busy' && (
              <button
                onClick={() => completeOrder(courier.id)}
                style={{ marginLeft: '10px', padding: '2px 5px', fontSize: '10px', cursor: 'pointer' }}
              >
                Завершити
              </button>
            )}
            <br />
            Локація: ({courier.location.lat?.toFixed(4)}, {courier.location.lng?.toFixed(4)})
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatusList;
