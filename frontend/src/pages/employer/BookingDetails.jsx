import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';

export default function BookingDetails() {
  const { bookingId } = useParams();
  const [bookingDetails, setBookingDetails] = useState(null);

  useEffect(() => {
    const fetchBookingDetails = async () => {
      try {
        const res = await api.get(`/api/booking/${bookingId}`);
        setBookingDetails(res.data);
      } catch (err) {
        console.error('Error fetching booking details:', err);
      }
    };

    fetchBookingDetails();
  }, [bookingId]);

  if (!bookingDetails) return <div>Loading...</div>;

  return (
    <div className="booking-details">
      <h2>Booking Details</h2>
      <div className="details">
        <h3>Job Title: {bookingDetails.job_title}</h3>
        <p><strong>Employee:</strong> {bookingDetails.employee_name}</p>
        <p><strong>Status:</strong> {bookingDetails.status}</p>
        <p><strong>Payment Status:</strong> {bookingDetails.payment_status}</p>
        <p><strong>Location:</strong> {bookingDetails.location}</p>
        <p><strong>Job Description:</strong> {bookingDetails.job_description}</p>
        <button className="btn">Confirm Booking</button>
      </div>
    </div>
  );
}
