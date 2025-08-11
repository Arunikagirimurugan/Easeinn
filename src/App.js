// src/App.js
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Dashboard from './components/Dashboard';
import BookRoom from './components/BookRoom';
import RentStatus from './components/RentStatus';
import LeaveForm from './components/LeaveForm';
import RoomStatus from './components/RoomStatus';
import UserList from './components/UserList';
import Announcements from './components/Announcements';
import NotFound from './components/NotFound';
import MainLayout from './components/MainLayout';
import Home1 from './components/Home1';
import { AuthProvider } from './components/Auth'; 
import VacancyList from './components/VacancyList';
import ApplicationForm from './components/ApplicationForm';

import { ToastContainer } from 'react-toastify';  // ✅ add this
import 'react-toastify/dist/ReactToastify.css';   // ✅ add this

function App() {
  return (
    <AuthProvider>
      <>
        <Routes>
          <Route path="/" element={<MainLayout><Home1 /></MainLayout>} />
          <Route path="/home" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/login" element={<MainLayout><Login /></MainLayout>} />
          <Route path="/signup" element={<MainLayout><Signup /></MainLayout>} />
          <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
          <Route path="/book-room" element={<MainLayout><BookRoom /></MainLayout>} />
          <Route path="/vacancies" element={<MainLayout><VacancyList /></MainLayout>} />
          <Route path="/applications/:roomId" element={<MainLayout><ApplicationForm /></MainLayout>} />
          <Route path="/rent" element={<MainLayout><RentStatus /></MainLayout>} />
          <Route path="/leave" element={<MainLayout><LeaveForm /></MainLayout>} />
          <Route path="/room-status" element={<MainLayout><RoomStatus /></MainLayout>} />
          <Route path="/users" element={<MainLayout><UserList /></MainLayout>} />
          <Route path="/announcements" element={<MainLayout><Announcements /></MainLayout>} />
          <Route path="*" element={<MainLayout><NotFound /></MainLayout>} />
        </Routes>

        <ToastContainer position="top-center" autoClose={2000} /> {/* ✅ Toast container */}
      </>
    </AuthProvider>
  );
}

export default App;
