import React from 'react';
import '../styles/Home1.css'; 
import BuildingImg from './Assets/building.png';


const Home1 = () => {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="header">
        <h1 className="logo">EaseINN</h1>
        <div className="auth-links">
          <a href="/login">Login</a>
          <a href="/signup">Sign Up</a>
        </div>
      </header>

      {/* Main Content Block */}
      <main className="main-content">
        <section className="info-section">
          <div className="info-overlay">
            <h2>Welcome to EaseINN – A Place You’ll Call Home</h2>
            <p>
              Experience premium PG living like never before. Whether you're a student or a working professional,
              EaseINN offers the comfort, convenience, and security you deserve.
            </p>
          </div>
        </section>

        <section className="hostel-image-section">
          <img
            src={BuildingImg}
            alt="EaseINN Hostel View"
            className="hostel-image"
          />
        </section>

        <section className="info-section">
          <div className="info-overlay">
            <h2>✨ Our Top Facilities</h2>
            <ul style={{ textAlign: 'left', fontSize: '1.1rem', lineHeight: '2rem' }}>
              <li>🛏️ Fully Furnished AC/Non-AC Rooms</li>
              <li>🚿 Attached Bathrooms with 24x7 Hot Water</li>
              <li>🍽️ Hygienic Daily Meals + Filtered Drinking Water</li>
              <li>📶 200 Mbps High-Speed Wi-Fi</li>
              <li>📚 Dedicated Study Area & Power Backup</li>
              <li>🧹 Daily Housekeeping & Laundry Services</li>
              <li>🎥 CCTV Surveillance & Secure Entry</li>
              <li>💬 Friendly In-House Support Staff</li>
            </ul>
          </div>
        </section>

        <section className="info-section">
          <div className="info-overlay">
            <h2>📍 Visit Us</h2>
            <p style={{ fontSize: '1.1rem' }}>
              EaseINN PG Accommodation,<br />
              No. 42, College Road,<br />
              Near Karpagam College, Eachanari,<br />
              Coimbatore, Tamil Nadu – 641021
            </p>
            <p style={{ marginTop: '10px', fontSize: '1rem', color: 'black' }}>
              📞 +91 98765 43210 &nbsp; | &nbsp; 📧 contact@easeinn.co.in
            </p>
          </div>
        </section>
      </main>

      {/* Optional Footer */}
      <footer className="footer">
        <p>© 2025 EaseINN. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home1;
