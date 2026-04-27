import React from 'react';
import '../../styles/dashboard.css';

const Profile = () => {
  return (
    <div>
      <h1 className="dashboard-title">My Profile</h1>
      <p className="dashboard-subtitle">Manage your personal information</p>

      <div className="profile-card">
        <form className="profile-form">
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" defaultValue="John Doe" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" defaultValue="john.doe@example.com" />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input type="text" defaultValue="0301-1234567" />
          </div>
          <div className="form-group">
            <label>Address</label>
            <textarea defaultValue="House #123, Street 5, Islamabad" />
          </div>
          <div className="form-group">
            <label>Service Type</label>
            <select defaultValue="cook">
              <option value="cook">Cook</option>
              <option value="maid">Maid</option>
              <option value="driver">Driver</option>
              <option value="guard">Security Guard</option>
            </select>
          </div>
          <button className="filter-btn" style={{ width: 'fit-content' }}>Update Profile</button>
        </form>
      </div>
    </div>
  );
};

export default Profile;