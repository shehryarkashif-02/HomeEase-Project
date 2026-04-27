import React, { useEffect, useState, useContext } from "react";
import api from "../../services/api";
import { AuthContext } from "../../context/AuthContext";
import "../../styles/myjobs.css";  // Import the CSS file for styling

export default function MyJobs() {
  const { token } = useContext(AuthContext);
  const [ongoingJobs, setOngoingJobs] = useState([]);
  const [completedJobs, setCompletedJobs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      // Assuming there are separate API routes for ongoing and completed jobs
      const ongoingRes = await api.get("/api/me/ongoing-jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const completedRes = await api.get("/api/me/completed-jobs", {
        headers: { Authorization: `Bearer ${token}` },
      });

      setOngoingJobs(ongoingRes.data);
      setCompletedJobs(completedRes.data);
    } catch (err) {
      console.error("Error fetching jobs", err);
      setError("Failed to load jobs");
    }
  };

  return (
    <div className="myjobs-container">
      <h2 className="page-title">My Jobs</h2>

      {error && <p className="error">{error}</p>}

      {/* Ongoing Jobs Section */}
      <div className="jobs-section">
        <h3>Ongoing Jobs</h3>
        {ongoingJobs.length === 0 ? (
          <p>No ongoing jobs</p>
        ) : (
          <div className="jobs-list">
            {ongoingJobs.map((job) => (
              <div key={job.id} className="job-card">
                <h4>{job.title}</h4>
                <p>{job.description}</p>
                <p><strong>Time:</strong> {job.time}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Time Period:</strong> {job.timePeriod}</p>
                <small>Started: {job.startedAt?.split("T")[0]}</small>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Completed Jobs Section */}
      <div className="jobs-section">
        <h3>Completed Jobs</h3>
        {completedJobs.length === 0 ? (
          <p>No completed jobs</p>
        ) : (
          <div className="jobs-list">
            {completedJobs.map((job) => (
              <div key={job.id} className="job-card completed">
                <h4>{job.title}</h4>
                <p>{job.description}</p>
                <p><strong>Time:</strong> {job.time}</p>
                <p><strong>Location:</strong> {job.location}</p>
                <p><strong>Time Period:</strong> {job.timePeriod}</p>
                <p><strong>Completed On:</strong> {job.completedAt?.split("T")[0]}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
