import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";

const PaymentHistory = () => {
  const { token } = useContext(AuthContext); // Get token from AuthContext
  const [payments, setPayments] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPaymentHistory = async () => {
      try {
        const response = await axios.get("/api/me/payment-history", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Check if response.data is an array
        if (Array.isArray(response.data)) {
          setPayments(response.data);
        } else {
          // Log the response for debugging
          console.error("Unexpected response format:", response.data);
          throw new Error("Unexpected response format");
        }
      } catch (err) {
        setError(err.message || "Failed to load payment history");
        console.error("Error fetching payment history:", err);
      }
    };

    fetchPaymentHistory();
  }, [token]);

  return (
    <div className="payment-history-container">
      <h2>Payment History</h2>

      {error && <p className="error">{error}</p>}

      <div className="payments-list">
        {payments.length === 0 ? (
          <p>No payments found.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Booking ID</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((payment) => (
                <tr key={payment.id}>
                  <td>{payment.id}</td>
                  <td>{payment.booking_id}</td>
                  <td>{payment.amount}</td>
                  <td>{payment.method}</td>
                  <td>{payment.status}</td>
                  <td>{new Date(payment.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default PaymentHistory;
