import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../../context/AuthContext";
import ProfileForm from "../../components/ProfileForm";  // Import reusable ProfileForm
import api from "../../services/api";  // To fetch profile data if needed
import "../../styles/profile.css";  // Global profile CSS

export default function EmployeeProfile() {
  const { user, token, refreshProfile } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState({});
  const [editMode, setEditMode] = useState(false);

  // Fetch user profile data when the component mounts
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/api/users/me");
        setProfile(res.data);  // Set profile data
        setFormData(res.data);  // Initialize form data with current profile values
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };
    if (token) {
      fetchProfile();  // Fetch profile only if the user is authenticated
    }
  }, [token]);

  // Handle form field changes
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Handle updating the profile on Save
  const handleUpdate = async () => {
    try {
      const res = await api.put("/api/users/me", formData);  // Send updated form data to backend
      alert(res.data.message || "Profile updated successfully!"); // Show success message
      setEditMode(false);  // Exit edit mode
      setProfile(formData);  // Update the profile with the new data
      if (refreshProfile) refreshProfile();  // Refresh profile if needed
    } catch (err) {
      console.error("Update error:", err);
      alert("Update failed");
    }
  };

  // Loading state until the profile data is fetched
  if (!profile) return <div>Loading...</div>;

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h3>Employee Profile</h3>

        {/* Edit/Save Button */}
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
        role="employee"  // Pass "employee" as the role for employee-specific logic
        editMode={editMode}  // Pass editMode to the ProfileForm
      />
    </div>
  );
}
