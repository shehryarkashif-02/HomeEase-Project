import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HireEmployee = () => {
  const [employees, setEmployees] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get('/api/employer/employees');
        setEmployees(response.data);
      } catch (error) {
        setError('Error loading employees');
        console.error(error);
      }
    };

    fetchEmployees();
  }, []);

  const handleHire = (employeeId) => {
    alert(`Hiring Employee ID: ${employeeId}`);
    // Add API call for hiring
  };

  return (
    <div className="hire-employee-container">
      <h2>Hire Employees</h2>
      {error && <p className="error">{error}</p>}
      <div className="employee-list">
        {employees.length === 0 ? (
          <p>No employees found</p>
        ) : (
          employees.map((employee) => (
            <div key={employee.id} className="employee-card">
              <h3>{employee.name}</h3>
              <p><strong>Expertise:</strong> {employee.expertise.join(', ')}</p>
              <button onClick={() => handleHire(employee.id)}>Hire</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default HireEmployee;
