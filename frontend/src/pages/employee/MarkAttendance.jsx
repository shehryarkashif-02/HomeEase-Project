// src/pages/employee/MarkAttendance.jsx
import React from 'react';

export default function MarkAttendance() {
  const handleMarkAttendance = () => {
    alert('Attendance marked for today!');
  };

  return (
    <div className="mark-attendance">
      <h2>Mark Your Attendance</h2>
      <p>Click the button below to mark your attendance for today.</p>
      <button onClick={handleMarkAttendance}>Mark Attendance</button>
    </div>
  );
}
