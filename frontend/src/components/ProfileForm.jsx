// src/components/ProfileForm.jsx
import React from "react";

export default function ProfileForm({ profile, formData, editMode, handleChange, role }) {
  return (
    <div className="profile-grid">
      <label>Name</label>
      {editMode ? (
        <input name="name" value={formData.name || ""} onChange={handleChange} />
      ) : (
        <div>{profile.name || "-"}</div>
      )}

      <label>Email</label>
      <div>{profile.email}</div>

      <label>Phone</label>
      {editMode ? (
        <input name="phone" value={formData.phone || ""} onChange={handleChange} />
      ) : (
        <div>{profile.phone || "-"}</div>
      )}

      {role === "employee" ? (
        <>
          <label>City</label>
          {editMode ? (
            <input name="city" value={formData.city || ""} onChange={handleChange} />
          ) : (
            <div>{profile.city || "-"}</div>
          )}

          <label>Address</label>
          {editMode ? (
            <input name="address" value={formData.address || ""} onChange={handleChange} />
          ) : (
            <div>{profile.address || "-"}</div>
          )}
        </>
      ) : (
        <>
          <label>Company</label>
          {editMode ? (
            <input name="company" value={formData.company || ""} onChange={handleChange} />
          ) : (
            <div>{profile.company || "-"}</div>
          )}

          <label>Business Registration</label>
          {editMode ? (
            <input name="businessRegistration" value={formData.businessRegistration || ""} onChange={handleChange} />
          ) : (
            <div>{profile.businessRegistration || "-"}</div>
          )}
        </>
      )}

      <label>Role</label>
      <div>{profile.role}</div>

      <label>CNIC verification</label>
      <div>{profile.cnic_verified}</div>

      <label>Employment type</label>
      <div>{profile.employment_type || "-"}</div>
    </div>
  );
}
