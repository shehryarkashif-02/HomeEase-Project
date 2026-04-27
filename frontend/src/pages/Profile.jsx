// src/pages/Profile.jsx
import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import ProfileForm from "../components/ProfileForm"; // Import the reusable ProfileForm

const Profile = () => {
  const { user, token, refreshProfile } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/users/me"); // API call for profile
        setProfile(res.data);
        setFormData(res.data);
      } catch (err) {
        console.error("Fetch profile error:", err);
      }
    };
    fetchProfile();
  }, [token]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await api.put("/api/users/me", formData);
      alert(res.data.message || "Updated");
      setEditMode(false);
      if (refreshProfile) refreshProfile();  // Refresh user profile context
    } catch (err) {
      console.error("Update error:", err);
      alert(err?.response?.data?.message || "Update failed");
    }
  };

  const handleBecomeProvider = async () => {
    try {
      const res = await api.put("/api/users/me/upgrade-provider");
      alert(res.data.message || "Upgraded");
      setProfile((p) => ({ ...(p || {}), role: "employee" }));
    } catch (err) {
      console.error(err);
      alert("Upgrade failed");
    }
  };

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      <ProfileForm
        profile={profile}
        formData={formData}
        editMode={editMode}
        handleChange={handleChange}
      />

      <div style={{ marginTop: 20 }}>
        {profile.role === "employer" && (
          <button onClick={handleBecomeProvider} className="btn">Become Service Provider</button>
        )}

        {!editMode ? (
          <button onClick={() => setEditMode(true)} className="btn">Edit</button>
        ) : (
          <button onClick={handleUpdate} className="btn">Save Changes</button>
        )}
      </div>
    </div>
  );
};

export default Profile;
