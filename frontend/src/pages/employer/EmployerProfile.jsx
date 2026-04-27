import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import ProfileForm from "../../components/ProfileForm";  // Reusable ProfileForm component
import api from "../../services/api";  // To fetch profile data if needed
import "../../styles/profile.css";  // Global profile styles

export default function EmployerProfile() {
  const { user, token, refreshProfile } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/users/me");
        setProfile(res.data);
        setFormData(res.data);  // Initialize the form data with profile values
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    if (token) {
      fetchProfile();
    }
  }, [token]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      const res = await api.put("/api/users/me", formData);  // Send updated form data to backend
      alert(res.data.message || "Profile updated successfully!");
      setEditMode(false);  // Exit edit mode
      setProfile(formData);  // Update profile with the new data
      if (refreshProfile) refreshProfile();  // Optionally refresh profile if needed
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed");
    }
  };

  if (!profile) return <div>Loading...</div>;  // Show loading if profile data is not yet fetched

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h3>Employer Profile</h3>

        {/* Toggle between Edit and Save buttons */}
        {!editMode ? (
          <button onClick={() => setEditMode(true)} className="edit-btn">
            Edit
          </button>
        ) : (
          <button onClick={handleUpdate} className="save-btn">
            Save Changes
          </button>
        )}
      </div>

      {/* Profile Form */}
      <ProfileForm
        profile={profile}
        formData={formData}
        handleChange={handleChange}
        role="employer"  // Pass "employer" as the role for employer-specific logic
        editMode={editMode}  // Pass editMode to ProfileForm
      />
    </div>
  );
}
