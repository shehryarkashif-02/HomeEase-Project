import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../../styles/dashboard.css';
import '../../../styles/admin-components.css';
import adminService from '../../../services/adminService';

const AdminContracts = () => {
  const navigate = useNavigate();
  const [contracts, setContracts] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    active: 0,
    pending: 0,
    totalValue: 0
  });

  useEffect(() => {
    fetchContracts();
  }, []);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const data = await adminService.getContracts();
      setContracts(data);
      
      // Calculate stats
      const active = data.filter(c => c.status === 'active').length;
      const pending = data.filter(c => c.status === 'pending').length;
      const totalValue = data.reduce((sum, c) => {
        const amount = parseInt(c.amount?.replace(/[^0-9]/g, '') || '0');
        return sum + amount;
      }, 0);
      
      setStats({
        total: data.length,
        active,
        pending,
        totalValue: totalValue.toLocaleString()
      });
    } catch (error) {
      console.error('Error fetching contracts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredContracts = filter === 'all' 
    ? contracts 
    : contracts.filter(c => c.status === filter);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading contracts...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Contract Management</h1>
        <p className="dashboard-subtitle">Manage and monitor all service contracts</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card gradient-blue" onClick={() => navigate('/admin/contracts')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">📄</div>
          <div className="stat-content">
            <h3>Total Contracts</h3>
            <p className="stat-number">{stats.total}</p>
          </div>
        </div>
        <div className="stat-card gradient-green" onClick={() => navigate('/admin/contracts?status=active')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <h3>Active</h3>
            <p className="stat-number">{stats.active}</p>
          </div>
        </div>
        <div className="stat-card gradient-orange" onClick={() => navigate('/admin/contracts?status=pending')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>Pending</h3>
            <p className="stat-number">{stats.pending}</p>
          </div>
        </div>
        <div className="stat-card gradient-purple" onClick={() => navigate('/admin/revenue')} style={{ cursor: 'pointer' }}>
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <h3>Total Value</h3>
            <p className="stat-number">Rs. {stats.totalValue}</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filter-bar" style={{ marginTop: '20px' }}>
        <input type="text" placeholder="Search contracts..." className="filter-input" />
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Status</option>
          <option value="active">Active</option>
          <option value="pending">Pending</option>
          <option value="terminated">Terminated</option>
        </select>
        <select className="filter-select">
          <option>All Services</option>
          <option>Cook</option>
          <option>Maid</option>
          <option>Driver</option>
          <option>Security Guard</option>
        </select>
        <button className="btn-primary" onClick={() => navigate('/admin/contracts/new')}>+ New Contract</button>
      </div>

      {/* Contracts Table */}
      <div className="table-card" style={{ marginTop: '30px' }}>
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Contract ID</th>
              <th>Employee</th>
              <th>Employer</th>
              <th>Service</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Payment</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredContracts.length > 0 ? filteredContracts.map(contract => (
              <tr key={contract.id}>
                <td>{contract.id}</td>
                <td>{contract.employee}</td>
                <td>{contract.employer}</td>
                <td>{contract.service}</td>
                <td>{contract.startDate}</td>
                <td>{contract.endDate}</td>
                <td>{contract.amount}</td>
                <td>
                  <span className={`status ${contract.status}`}>
                    {contract.status}
                  </span>
                </td>
                <td>
                  <span className={`status ${contract.paymentStatus}`}>
                    {contract.paymentStatus}
                  </span>
                </td>
                <td>
                  <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}`)} title="View">👁️</button>
                  <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}/edit`)} title="Edit">✏️</button>
                  <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}/terminate`)} title="Terminate">❌</button>
                  <button className="btn-icon" onClick={() => navigate(`/admin/contracts/${contract.id}/pdf`)} title="Download PDF">📄</button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan="10" style={{ textAlign: 'center', padding: '40px' }}>
                  No contracts found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Contract Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '30px' }}>
        <div className="table-card">
          <h3 style={{ marginBottom: '20px' }}>Contracts by Service</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Service</th>
                <th>Count</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              {['Cook', 'Maid', 'Driver', 'Security Guard'].map(service => {
                const serviceContracts = contracts.filter(c => c.service === service);
                const count = serviceContracts.length;
                const value = serviceContracts.reduce((sum, c) => {
                  const amount = parseInt(c.amount?.replace(/[^0-9]/g, '') || '0');
                  return sum + amount;
                }, 0);
                return (
                  <tr key={service}>
                    <td>{service}</td>
                    <td>{count}</td>
                    <td>Rs. {value.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <h3 style={{ marginBottom: '20px' }}>Expiring Soon</h3>
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Contract</th>
                <th>Employee</th>
                <th>End Date</th>
                <th>Days Left</th>
              </tr>
            </thead>
            <tbody>
              {contracts
                .filter(c => c.status === 'active')
                .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
                .slice(0, 3)
                .map(contract => {
                  const daysLeft = Math.ceil((new Date(contract.endDate) - new Date()) / (1000 * 60 * 60 * 24));
                  return (
                    <tr key={contract.id}>
                      <td>{contract.id}</td>
                      <td>{contract.employee}</td>
                      <td>{contract.endDate}</td>
                      <td>{daysLeft > 0 ? daysLeft : 'Expired'}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminContracts;