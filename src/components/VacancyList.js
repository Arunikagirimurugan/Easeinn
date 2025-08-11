import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from './Auth';
import '../styles/VacancyList.css';

function VacancyList() {
  const { currentUser } = useContext(AuthContext);
  const [rooms, setRooms] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:4000/rooms')
      .then(res => setRooms(res.data))
      .catch(err => console.error("Error fetching rooms:", err));
  }, []);

  // Check if the user already booked *any* room
  const hasUserBookedAnyRoom = () => {
    return rooms.some(room => room.occupants.includes(currentUser?.id));
  };

  const handleBook = async (roomId) => {
    const room = rooms.find(r => r.id === roomId);
    if (!room) {
      alert("Room not found!");
      return;
    }

    if (!currentUser) {
      navigate(`/applications/${roomId}`);
      return;
    }

    if (hasUserBookedAnyRoom()) {
      return alert("You have already booked a room!");
    }

    if (room.occupants.length >= room.capacity) {
      return alert("Room is full!");
    }

    const updatedRoom = {
      ...room,
      occupants: [...room.occupants, currentUser.id],
    };

    try {
      await axios.put(`http://localhost:4000/rooms/${roomId}`, updatedRoom);
      navigate(`/applications/${roomId}`);
    } catch (error) {
      alert("Something went wrong while booking.");
    }
  };

  const roomTypes = ['single', 'double', 'triple', '4-sharing'];

  const getRentByType = (type) => {
    switch (type) {
      case 'single': return 9000;
      case 'double': return 8000;
      case 'triple': return 7500;
      case '4-sharing': return 6500;
      default: return 0;
    }
  };

  return (
    <div className="vacancy-container">
      <h2 className="vacancy-title">🏠 Available Rooms for Booking</h2>

      {roomTypes.map((type) => {
        const filteredRooms = rooms.filter(room => room.roomType === type);
        if (filteredRooms.length === 0) return null;

        return (
          <div key={type} className="room-type-section">
            <h3 className="room-type-heading">{type.toUpperCase()} Rooms</h3>
            <div className="room-grid">
              {filteredRooms.map(room => {
                const isVacant = room.occupants.length < room.capacity;
                const isUserBookedAny = currentUser && hasUserBookedAnyRoom();
                const isUserBookedThis = currentUser && room.occupants.includes(currentUser.id);
                const rent = getRentByType(room.roomType);

                return (
                  <div
                    key={room.id}
                    className={`room-card ${!isVacant ? 'full' : ''}`}
                  >
                    <p><strong>Room ID:</strong> {room.id}</p>
                    <p><strong>Floor:</strong> {room.floor}</p>
                    <p><strong>Capacity:</strong> {room.capacity}</p>
                    <p><strong>Occupied:</strong> {room.occupants.length}</p>
                    <p><strong>Vacant:</strong> {room.capacity - room.occupants.length}</p>
                    <p><strong>Rent:</strong> ₹{rent}</p>

                    <button
                      onClick={() => handleBook(room.id)}
                      className={`book-btn ${isUserBookedAny || !isVacant ? 'disabled' : 'available'}`}
                      disabled={isUserBookedAny || !isVacant}
                    >
                      {isUserBookedThis
                        ? 'Already Booked'
                        : isUserBookedAny
                        ? 'Already Booked a Room'
                        : isVacant
                        ? '✅ Book Now'
                        : 'Full'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default VacancyList;
