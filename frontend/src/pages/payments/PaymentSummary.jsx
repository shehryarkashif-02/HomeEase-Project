// src/pages/payments/PaymentSummary.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';

const PaymentSummary = () => {
  const [paymentSummary, setPaymentSummary] = useState({ total: 0, pending: 0 });

  useEffect(() => {
    // Mock data fetching for payment summary
    setPaymentSummary({
      total: 2000,
      pending: 500,
    });
  }, []);

  return (
    <Layout>
      <h1>Payment Summary</h1>
      <p>Total Amount: ${paymentSummary.total}</p>
      <p>Pending Amount: ${paymentSummary.pending}</p>
    </Layout>
  );
};

export default PaymentSummary;
