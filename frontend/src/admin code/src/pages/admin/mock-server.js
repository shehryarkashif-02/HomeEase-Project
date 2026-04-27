const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());

// Mock Data
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', status: 'pending', userType: 'employer' },
  { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', status: 'active', userType: 'employee', service: 'maid' },
  { id: 3, name: 'Mike Johnson', email: 'mike@example.com', status: 'blocked', userType: 'employer' },
  { id: 4, name: 'Emma Wilson', email: 'emma@example.com', status: 'pending', userType: 'employee', service: 'chef' },
  { id: 5, name: 'Robert Brown', email: 'robert@example.com', status: 'active', userType: 'employee', service: 'driver' }
];

const mockContracts = [
  { id: 1, contractId: 'CT-2024-001', status: 'pending', employer: 'John Smith', employee: 'Sarah Johnson', service: 'maid' },
  { id: 2, contractId: 'CT-2024-002', status: 'approved', employer: 'Mike Wilson', employee: 'Robert Brown', service: 'driver' }
];

// Authentication endpoint
app.post('/api/login', (req, res) => {
  const { email, role } = req.body;
  res.json({
    success: true,
    token: `mock-jwt-token-${Date.now()}`,
    user: { email, role }
  });
});

// Admin endpoints
app.get('/api/admin/users', (req, res) => {
  res.json({ users: mockUsers });
});

app.post('/api/admin/users/:id/approve', (req, res) => {
  res.json({ success: true, message: 'User approved' });
});

app.post('/api/admin/users/:id/reject', (req, res) => {
  res.json({ success: true, message: 'User rejected' });
});

app.get('/api/admin/analytics/dashboard', (req, res) => {
  res.json({
    totalUsers: mockUsers.length,
    activeUsers: mockUsers.filter(u => u.status === 'active').length,
    pendingApprovals: mockUsers.filter(u => u.status === 'pending').length,
    todayRevenue: 4520,
    activeContracts: mockContracts.filter(c => c.status === 'approved').length,
    pendingContracts: mockContracts.filter(c => c.status === 'pending').length
  });
});

app.get('/api/admin/contracts', (req, res) => {
  res.json({ contracts: mockContracts });
});

// Start server
app.listen(PORT, () => {
  console.log(`✅ Mock API Server running at http://localhost:${PORT}`);
  console.log(`📚 Available endpoints:`);
  console.log(`   POST /api/login`);
  console.log(`   GET  /api/admin/users`);
  console.log(`   POST /api/admin/users/:id/approve`);
  console.log(`   GET  /api/admin/analytics/dashboard`);
  console.log(`   GET  /api/admin/contracts`);
});