import React from 'react';
import "../styles/auth.css";

const Signup = () => {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>HomeEase</h1>
        <h2>Create Your Account</h2>
        <p>Join HomeEase and get trusted home services</p>
        <form>
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <input type="password" placeholder="Confirm Password" />
          <button type="submit">Sign Up</button>
        </form>
        <p>Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
};

export default Signup;