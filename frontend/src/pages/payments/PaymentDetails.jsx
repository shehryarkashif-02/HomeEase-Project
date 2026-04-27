// src/pages/payments/PaymentDetails.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';

const PaymentDetails = () => {
  const [payment, setPayment] = useState({ amount: 0, status: 'Pending' });

  useEffect(() => {
    // Mock data fetching for payment details
    setPayment({
      amount: 500,
      status: 'Completed',
    });
  }, []);

  return (
    <Layout>
      <h1>Payment Details</h1>
      <p>Amount: ${payment.amount}</p>
      <p>Status: {payment.status}</p>
    </Layout>
  );
};

export default PaymentDetails;
