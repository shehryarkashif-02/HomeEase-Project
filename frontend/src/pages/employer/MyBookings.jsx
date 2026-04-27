import React, { useEffect, useState, useContext } from "react";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "../../styles/mybookings.css";  // Import the CSS file for styling

export default function MyBookings() {
  const { token } = useContext(AuthContext);
  const [ongoingBookings, setOngoingBookings] = useState([]);
  const [completedBookings, setCompletedBookings] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      // Assuming there are separate API routes for ongoing and completed bookings
      const ongoingRes = await api.get("/api/employer/ongoing-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const completedRes = await api.get("/api/employer/completed-bookings", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOngoingBookings(ongoingRes.data);
      setCompletedBookings(completedRes.data);
    } catch (err) {
      console.error("Error fetching bookings", err);
      setError("Failed to load bookings");
    }
  };

  return (
    <div className="mybookings-container">
      <h2 className="page-title">My Bookings</h2>

      {error && <p className="error">{error}</p>}

      {/* Ongoing Bookings Section */}
      <div className="bookings-section">
        <h3>Ongoing Bookings</h3>
        {ongoingBookings.length === 0 ? (
          <p>No ongoing bookings</p>
        ) : (
          <div className="bookings-list">
            {ongoingBookings.map((booking) => (
              <div key={booking.id} className="booking-card">
                <h4>{booking.job_title}</h4>
                <p><strong>Employee:</strong> {booking.employee_name}</p>
                <p><strong>Status:</strong> {booking.status}</p>
                <p><strong>Location:</strong> {booking.location}</p>
                <p><strong>Booking Date:</strong> {booking.created_at?.split("T")[0]}</p>
                <button className="btn">Manage Booking</button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Bookings Section */}
      <div className="bookings-section">
        <h3>Completed Bookings</h3>
        {completedBookings.length === 0 ? (
          <p>No completed bookings</p>
        ) : (
          <div className="bookings-list">
            {completedBookings.map((booking) => (
              <div key={booking.id} className="booking-card completed">
                <h4>{booking.job_title}</h4>
                <p><strong>Employee:</strong> {booking.employee_name}</p>
                <p><strong>Status:</strong> {booking.status}</p>
                <p><strong>Location:</strong> {booking.location}</p>
                <p><strong>Completed On:</strong> {booking.completed_at?.split("T")[0]}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
