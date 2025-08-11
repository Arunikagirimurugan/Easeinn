
import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import '../styles/ApplicationForm.css';
import { AuthContext } from './Auth';

function ApplicationForm() {
  const { roomId } = useParams();
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    permanentAddress: '',
    aadharNumber: '',
    collegeName: '',
    roomId: roomId,
  });


  useEffect(() => {
    if (currentUser) {
      setForm(prev => ({
        ...prev,
        email: currentUser.email,
        phone: currentUser.phone,
        name: currentUser.name,
      }));
    }
  }, [currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      
      await axios.post('http://localhost:4000/applications', form);

      
      const roomRes = await axios.get(`http://localhost:4000/rooms/${roomId}`);
      const room = roomRes.data;

      if (!room.occupants.includes(currentUser.id)) {
        const updatedRoom = {
          ...room,
          occupants: [...room.occupants, currentUser.id],
        };

        await axios.put(`http://localhost:4000/rooms/${roomId}`, updatedRoom);
      }

      alert('Application submitted and room updated successfully!');
      navigate('/Home');
    } catch (err) {
      console.error('Submission error:', err);
      alert('Something went wrong while submitting!');
    }
  };

  return (
    <div className="application-container">
      <h2 className='applicationform'>EaseInn - Application Form</h2>
      <form className="application-form" onSubmit={handleSubmit}>
        <input name="name" onChange={handleChange} value={form.name} placeholder="Full Name" required />
        <input name="age" type="number" onChange={handleChange} placeholder="Age" required />
        <select name="gender" onChange={handleChange} required>
          <option value="">-- Gender --</option>
          <option value="Female">Female</option>
          <option value="Male">Male</option>
          <option value="Other">Other</option>
        </select>
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
        <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" required />
        <input name="parentName" onChange={handleChange} placeholder="Parent's Name" required />
        <input name="parentPhone" onChange={handleChange} placeholder="Parent's Phone Number" required />
        <textarea name="permanentAddress" onChange={handleChange} placeholder="Permanent Address" required />
        <input name="aadharNumber" onChange={handleChange} placeholder="Aadhar Number" required />
        <input name="collegeName" onChange={handleChange} placeholder="College Name" required />

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default ApplicationForm;
