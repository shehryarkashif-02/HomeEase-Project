// src/components/forms/LeaveRequestForm.jsx
import React, { useState } from "react";
import axios from "axios";

const LeaveRequestForm = () => {
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("/api/leave-requests", {
        leaveType,
        startDate,
        endDate,
        reason,
      });
      alert(response.data.message);
    } catch (error) {
      console.error("Error submitting leave request:", error);
      alert("Error submitting leave request");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>Leave Type:</label>
        <select onChange={(e) => setLeaveType(e.target.value)} value={leaveType}>
          <option value="sick">Sick</option>
          <option value="casual">Casual</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label>Start Date:</label>
        <input type="date" onChange={(e) => setStartDate(e.target.value)} value={startDate} />
      </div>
      <div>
        <label>End Date:</label>
        <input type="date" onChange={(e) => setEndDate(e.target.value)} value={endDate} />
      </div>
      <div>
        <label>Reason:</label>
        <textarea onChange={(e) => setReason(e.target.value)} value={reason}></textarea>
      </div>
      <button type="submit">Submit Leave Request</button>
    </form>
  );
};

export default LeaveRequestForm;
