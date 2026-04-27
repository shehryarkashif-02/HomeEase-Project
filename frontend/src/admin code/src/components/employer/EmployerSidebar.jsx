import React from 'react'; 
import { Link } from "react-router-dom"; 
 
const EmployerSidebar = () => {
  return ( 
    <div style={{ width: '250px', background: '#34495e', color: 'white', padding: '20px' }}> 
      <h3 style={{ color: 'white', marginBottom: '30px' }}>Employer Panel</h3> 
      <ul style={{ listStyle: 'none', padding: 0 }}> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/bookings" style={{ color: 'white', textDecoration: 'none' }}>Bookings</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/search" style={{ color: 'white', textDecoration: 'none' }}>Find Services</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/attendance" style={{ color: 'white', textDecoration: 'none' }}>Attendance</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/payments" style={{ color: 'white', textDecoration: 'none' }}>Payments</Link></li> 
        <li style={{ marginBottom: '10px' }}><Link to="/employer/profile" style={{ color: 'white', textDecoration: 'none' }}>Profile</Link></li> 
      </ul> 
    </div> 
  ); 
}; 
 
export default EmployerSidebar; 
