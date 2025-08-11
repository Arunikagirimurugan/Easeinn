import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../styles/Signup.css'; // using same stylesheet as login

const Signup = () => {
  const [confPass, setConfPass] = useState('');
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== confPass) {
      alert('Passwords do not match!');
      return;
    }

    axios
      .post('http://localhost:4000/users', form)
      .then((res) => {
        alert('Signup successful!');
        navigate('/login'); // After signup, navigate to home with assumed profile UI
      })
      .catch((err) => {
        console.error(err);
        alert('Signup failed!');
      });
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <h2 className="sub-heading">EASEINN</h2>
        <h1 className="main-heading">Create new account<span className="dot">.</span></h1>
        <p className="member-text">Already a Member? <span className="login-link" onClick={() => navigate('/login')}>Log In</span></p>

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </div>

          <div className="input-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter mobile number"
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confPass}
              onChange={(e) => setConfPass(e.target.value)}
              placeholder="Re-enter password"
              required
            />
          </div>

          <div className="btn-group">
            <button type="button" className="create-btn" onClick={() => navigate('/')}>Back to Login        </button>
            <button type="submit" className="create-btn">Sign Up</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
