import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './Auth';
import '../styles/Home.css';
import { toast } from 'react-toastify';

// Import icons
import bookRoomImg from './Assets/book.png';
import rentImg from './Assets/rent.png';
import leaveImg from './Assets/leave.png';
import usersImg from './Assets/users.png';
import announceImg from './Assets/announce.png';

export default function Home() {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const options = [
    { label: 'Book Room', path: '/book-room', img: bookRoomImg },
    { label: 'Pay Rent', path: '/rent', img: rentImg },
    { label: 'Mention Leave', path: '/leave', img: leaveImg },
    { label: 'Know People', path: '/users', img: usersImg },
    { label: 'Announcements', path: '/announcements', img: announceImg },
  ];

 const handleLogout = () => {
  const confirmLogout = window.confirm("Are you sure you want to logout?");
  if (confirmLogout) {
    logout(); // Clear user context
    toast.success("You have been logged out successfully!");

    // Wait 2 seconds before redirecting
    setTimeout(() => {
      window.location.href = '/';
    }, 1000);
  }
};



  return (
    <div className="home-container">
      <header className="header">
        <h1 className="logo">EaseINN</h1>
        <div className="auth-links">
          {!currentUser ? (
            <>
              <a href="/login">Login</a>
              <a href="/signup">Sign Up</a>
            </>
          ) : (
            <button className="logout-btn" onClick={handleLogout}>Logout</button>
          )}
        </div>
      </header>

      <div className="welcome">
        {currentUser && <h2>Welcome, {currentUser.name} 👋</h2>}
        <h2>Your Second Home! More Than Just a Place to Live.</h2>
        <h3>
          Find Your Space, Find Your People: The Perfect Balance for Your Accommodation.
        </h3>
      </div>

      <main className="main-content">
        {options.map((option, idx) => (
          <div
            key={idx}
            className="option-card"
            onClick={() => navigate(option.path)}
          >
            <img src={option.img} alt={option.label} className="option-image" />
            <p className="option-label">{option.label}</p>
          </div>
        ))}
      </main>
    </div>
  );
}
