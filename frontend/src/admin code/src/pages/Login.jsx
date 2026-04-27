import React from 'react';
import "../styles/auth.css";

const Login = () => {
  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>HomeEase</h1>
        <h2>Login to HomeEase</h2>
        <form>
          <input type="email" placeholder="Email Address" />
          <input type="password" placeholder="Password" />
          <button type="submit">Login</button>
        </form>
        <p>Don't have an account? <a href="/signup">Sign Up</a></p>
      </div>
    </div>
  );
};

export default Login;