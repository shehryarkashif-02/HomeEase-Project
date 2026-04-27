// src/pages/employee/AttendanceHistory.jsx
import React from 'react';

const attendanceData = [
  { date: '2025-12-01', status: 'Present' },
  { date: '2025-12-02', status: 'Absent' },
  { date: '2025-12-03', status: 'Present' },
];

export default function AttendanceHistory() {
  return (
    <div className="attendance-history">
      <h2>Attendance History</h2>
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((entry, index) => (
            <tr key={index}>
              <td>{entry.date}</td>
              <td>{entry.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
