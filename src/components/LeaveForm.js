import React, { useState, useContext } from 'react';
import { AuthContext } from './Auth';
import axios from 'axios';
import '../styles/LeaveForm.css';

const LeaveForm = () => {
  const { currentUser } = useContext(AuthContext);
  const [leaveData, setLeaveData] = useState({
    from: '',
    to: '',
    reason: ''
  });

  const handleChange = (e) => {
    setLeaveData({
      ...leaveData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) {
      alert("Please log in to submit a leave request.");
      return;
    }

    const newLeave = {
      userId: currentUser.id,
      name: currentUser.name,
      ...leaveData
    };

    try {
      await axios.post('http://localhost:4000/leaves', newLeave);
      alert("Leave request submitted successfully!");
      setLeaveData({ from: '', to: '', reason: '' });
    } catch (error) {
      alert("Error submitting leave request.");
      console.error(error);
    }
  };

  return (
    <div className="leave-container">
      <h2>📝 Mention Your Leave</h2>
      <form onSubmit={handleSubmit} className="leave-form">
        <label>
          From Date:
          <input type="date" name="from" value={leaveData.from} onChange={handleChange} required />
        </label>
        <label>
          To Date:
          <input type="date" name="to" value={leaveData.to} onChange={handleChange} required />
        </label>
        <label>
          Reason for Leave:
          <textarea name="reason" value={leaveData.reason} onChange={handleChange} required />
        </label>
        <button type="submit">Submit Leave</button>
      </form>
    </div>
  );
};

export default LeaveForm;
