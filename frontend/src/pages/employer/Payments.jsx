import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import "../../styles/payment.css";


const Payments = () => {
  // State to handle the toggling of the "Pay Employee" and "Payment History" sections
  const [showPayEmployee, setShowPayEmployee] = useState(false);
  const [showPaymentHistory, setShowPaymentHistory] = useState(false);

  // Toggle visibility of Pay Employee section
  const togglePayEmployee = () => {
    setShowPayEmployee(!showPayEmployee);
    setShowPaymentHistory(false);  // Close the other section when one is opened
  };

  // Toggle visibility of Payment History section
  const togglePaymentHistory = () => {
    setShowPaymentHistory(!showPaymentHistory);
    setShowPayEmployee(false);  // Close the other section when one is opened
  };

  return (
    <div className="payments-container">
      {/* Payments Card */}
      <div className="dash-card">
        <h3>Payments</h3>
        <p className="dash-value">Manage employee payments and view payment history</p>
        
        <button className="dash-btn" onClick={togglePayEmployee}>
          Pay Employee
        </button>
        <button className="dash-btn" onClick={togglePaymentHistory}>
          Payment History
        </button>

        {/* Pay Employee Section */}
        {showPayEmployee && (
          <div className="pay-employee-card">
            <h4>Pay Employee</h4>
            <p>Select an employee and initiate payment for the job completed.</p>
            <Link to="/employer/payemployee" className="dash-btn">Pay Employee</Link>
          </div>
        )}

        {/* Payment History Section */}
        {showPaymentHistory && (
          <div className="payment-history-card">
            <h4>Payment History</h4>
            <p>View all past payments made to employees and their status.</p>
            <Link to="/employer/payment-history" className="dash-btn">View Payments</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Payments;
