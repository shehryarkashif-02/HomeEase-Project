import React from 'react';
import './dashboard.css';  // Import custom styles for the dashboard

const Dashboard = () => {
    return (
        <div className="dashboard-container">
            <nav className="sidebar">
                <ul>
                    <li><a href="#">Dashboard</a></li>
                    <li><a href="#">Profile</a></li>
                    <li><a href="#">Job Posts</a></li>
                    <li><a href="#">Service Bookings</a></li>
                    <li><a href="#">Payment History</a></li>
                </ul>
            </nav>
            <main className="main-content">
                <section className="overview">
                    <h2>Overview</h2>
                    <div className="stats">
                        <div className="stat-card">
                            <h3>Jobs Posted</h3>
                            <p>10</p>
                        </div>
                        <div className="stat-card">
                            <h3>Completed Jobs</h3>
                            <p>5</p>
                        </div>
                        <div className="stat-card">
                            <h3>Service Bookings</h3>
                            <p>3</p>
                        </div>
                    </div>
                </section>
                <section className="job-posts">
                    <h2>Job Posts</h2>
                    <button className="btn">Post New Job</button>
                </section>
                <section className="service-bookings">
                    <h2>Service Bookings</h2>
                </section>
            </main>
        </div>
    );
};

export default Dashboard;
