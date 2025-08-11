// src/components/BookRoom.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/BookRoom.css';

export default function BookRoom() {
  const navigate = useNavigate();

  return (
    <div className="bookroom-container">
      <div className="bookroom-card">
        <h2 className="bookroom-heading">Book Your PG Room Now</h2>
        <p className="bookroom-subtext">Secure your stay in a clean and friendly environment.</p>
        <button className="bookroom-button" onClick={() => navigate('/vacancies')}>
          See Vacancy and Book Your Spot
        </button>
      </div>
    </div>
  );
}
