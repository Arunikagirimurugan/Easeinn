// src/components/Login.js
import React, { useEffect, useState, useContext } from "react";
import '../styles/Login.css';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { AuthContext } from './Auth'; // ✅ Import AuthContext
import {toast} from 'react-toastify';

function Login() {
  const nav = useNavigate();
  const { login } = useContext(AuthContext); // ✅ Use context to set currentUser

  const [users, setUsers] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

useEffect(() => {
  axios.get('http://localhost:4000/users')
    .then(res => {
      console.log("Fetched users:", res.data);
      setUsers(res.data);
    })
    .catch(err => console.error("Error fetching users", err));
}, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = users.find(user => user.email === email && user.password === password);

    if (found) {
      login(found); // ✅ Set the logged-in user in context
      toast.success("Login successful!");
      setTimeout(() => {
      nav('/Home');
    }, 2000);
      
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h4 className="sub-heading">Welcome back</h4>
        <h1 className="main-heading">Login to your account<span className="dot">.</span></h1>
        <p className="member-text">Don’t have an account?
          <span className="login-link" onClick={() => nav('/signup')}> Sign Up</span>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="toggle-btn"
                onClick={() => setShowPassword(!showPassword)}
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#666" viewBox="0 0 24 24">
                    <path d="M12 5c-7.633 0-12 6.39-12 7s4.367 7 12 7 12-6.39 12-7-4.367-7-12-7zm0 12c-2.761 0-5-2.238-5-5 0-2.761 2.239-5 5-5s5 2.239 5 5c0 2.762-2.239 5-5 5z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#666" viewBox="0 0 24 24">
                    <path d="M12 5c-7.633 0-12 6.39-12 7s4.367 7 12 7 12-6.39 12-7-4.367-7-12-7zm0 12c-2.761 0-5-2.238-5-5 0-2.761 2.239-5 5-5s5 2.239 5 5c0 2.762-2.239 5-5 5zm11-7c0 .341-.035.675-.103 1h-2.021c.078-.322.124-.658.124-1s-.046-.678-.124-1h2.021c.068.325.103.659.103 1zm-22 0c0-.341.035-.675.103-1h2.021c-.078.322-.124.658-.124 1s.046.678.124 1h-2.021c-.068-.325-.103-.659-.103-1z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          <div className="btn-group">
            <button type="submit" className="create-btn">Login</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
