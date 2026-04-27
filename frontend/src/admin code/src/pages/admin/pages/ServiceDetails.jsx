import React, { useState, useEffect } from 'react';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';

const AdminServiceDetails = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    // Mock data
    setServices([
      { 
        id: 1, 
        name: 'Cook', 
        icon: '👨‍🍳',
        providers: 45,
        activeBookings: 128,
        revenue: 'Rs. 180,000',
        rating: 4.7,
        status: 'active',
        description: 'Experienced cooks for home-made local and continental meals.'
      },
      { 
        id: 2, 
        name: 'Maid', 
        icon: '🧹',
        providers: 38,
        activeBookings: 95,
        revenue: 'Rs. 135,000',
        rating: 4.5,
        status: 'active',
        description: 'Daily household cleaning and assistance.'
      },
      { 
        id: 3, 
        name: 'Driver', 
        icon: '🚗',
        providers: 28,
        activeBookings: 67,
        revenue: 'Rs. 90,000',
        rating: 4.8,
        status: 'active',
        description: 'Personal and family drivers.'
      },
      { 
        id: 4, 
        name: 'Security Guard', 
        icon: '🛡️',
        providers: 22,
        activeBookings: 52,
        revenue: 'Rs. 45,000',
        rating: 4.9,
        status: 'active',
        description: 'Trusted house & office security.'
      }
    ]);
  }, []);

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Service Details</h1>
        <p className="dashboard-subtitle">View and manage all services</p>
      </div>

      {/* Service Cards */}
      <div className="stats-grid" style={{ marginTop: '20px' }}>
        {services.map(service => (
          <div key={service.id} className="table-card" style={{ padding: '20px', cursor: 'pointer' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '15px' }}>
              <div style={{ fontSize: '48px' }}>{service.icon}</div>
              <div>
                <h3 style={{ fontSize: '20px', margin: '0' }}>{service.name}</h3>
                <p style={{ color: '#666', margin: '5px 0 0' }}>{service.providers} providers</p>
              </div>
            </div>
            <p style={{ color: '#555', marginBottom: '15px' }}>{service.description}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div>
                <small style={{ color: '#888' }}>Active Bookings</small>
                <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '5px 0' }}>{service.activeBookings}</p>
              </div>
              <div>
                <small style={{ color: '#888' }}>Revenue</small>
                <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '5px 0' }}>{service.revenue}</p>
              </div>
              <div>
                <small style={{ color: '#888' }}>Rating</small>
                <p style={{ fontSize: '18px', fontWeight: 'bold', margin: '5px 0' }}>{service.rating} ⭐</p>
              </div>
              <div>
                <small style={{ color: '#888' }}>Status</small>
                <p style={{ margin: '5px 0' }}>
                  <span className={`status ${service.status}`}>{service.status}</span>
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
              <button className="btn-primary" style={{ flex: 1 }}>View Details</button>
              <button className="btn-icon" style={{ fontSize: '20px' }}>✏️</button>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Chart */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Service Performance</h3>
        <div style={{ height: '250px', background: '#f5f5f5', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          📊 Service Performance Chart
        </div>
      </div>

      {/* Top Providers */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <h3 style={{ marginBottom: '20px' }}>Top Service Providers</h3>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Provider</th>
              <th>Service</th>
              <th>Completed Jobs</th>
              <th>Rating</th>
              <th>Earnings</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>Cook</td>
              <td>45</td>
              <td>4.9 ⭐</td>
              <td>Rs. 22,500</td>
              <td><button className="btn-icon">👁️</button></td>
            </tr>
            <tr>
              <td>Jane Smith</td>
              <td>Maid</td>
              <td>38</td>
              <td>4.8 ⭐</td>
              <td>Rs. 19,000</td>
              <td><button className="btn-icon">👁️</button></td>
            </tr>
            <tr>
              <td>Ali Khan</td>
              <td>Driver</td>
              <td>32</td>
              <td>4.9 ⭐</td>
              <td>Rs. 28,800</td>
              <td><button className="btn-icon">👁️</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminServiceDetails;