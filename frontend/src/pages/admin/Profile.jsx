// src/pages/admin/Profile.jsx
import React, { useState, useEffect } from 'react';
import Layout from '../../components/Layout';

const Profile = () => {
  const [profile, setProfile] = useState({ name: '', email: '', position: '' });

  useEffect(() => {
    // Simulated mock data for profile
    setProfile({
      name: 'Alice',
      email: 'alice@example.com',
      position: 'Admin',
    });
  }, []);

  return (
    <Layout>
      <h1>Profile</h1>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
      <p>Position: {profile.position}</p>
    </Layout>
  );
};

export default Profile;
