import React, { useState, useEffect } from 'react';
import api from '../../services/api';

export default function AttendanceView() {
  const [attendanceData, setAttendanceData] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAttendanceData = async () => {
      try {
        const res = await api.get('/api/employer/attendance');
        setAttendanceData(res.data);
      } catch (err) {
        setError('Failed to load attendance data');
      }
    };

    fetchAttendanceData();
  }, []);

  return (
    <div className="attendance-view">
      <h2>Employee Attendance</h2>
      {error && <p>{error}</p>}
      <div className="attendance-list">
        {attendanceData.length === 0 ? (
          <p>No attendance data available</p>
        ) : (
          attendanceData.map((employee) => (
            <div key={employee.employee_id} className="attendance-card">
              <h3>{employee.employee_name}</h3>
              <p><strong>Present Days:</strong> {employee.present_days}</p>
              <p><strong>Absent Days:</strong> {employee.absent_days}</p>
              <p><strong>Leave Days:</strong> {employee.leave_days}</p>
              <button className="btn">View Full Attendance</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
