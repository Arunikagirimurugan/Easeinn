import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../styles/UserList.css';

export default function UserList() {
  const [groupedData, setGroupedData] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, roomsRes] = await Promise.all([
          axios.get('http://localhost:4000/users'),
          axios.get('http://localhost:4000/rooms'),
        ]);

        const users = usersRes.data;
        const rooms = roomsRes.data;

        const roomTypeMap = {};

        rooms.forEach(room => {
          const type = room.roomType.toLowerCase();

          if (!roomTypeMap[type]) {
            roomTypeMap[type] = [];
          }

          const occupantsDetails = room.occupants.map(occId =>
            users.find(user => user.id === occId)
          ).filter(Boolean); // remove nulls if user not found

          roomTypeMap[type].push({
            roomId: room.id,
            floor: room.floor,
            occupants: occupantsDetails,
          });
        });

        setGroupedData(roomTypeMap);
      } catch (error) {
        console.error('Error loading user-room data:', error);
      }
    };

    fetchData();
  }, []);

  const readableTypes = {
    single: "Single Room",
    double: "Double Sharing",
    triple: "Triple Sharing",
    "4-sharing": "Four Sharing",
  };

  return (
  <div className="users-page">
    <h1>Know Your Roommates 👭</h1>

    {Object.keys(groupedData).map(type => (
      <div className="table-section" key={type}>
        <h2>{readableTypes[type] || type}</h2>

        <table className="tenant-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Room No</th>
              <th>Floor</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            {groupedData[type].map(room =>
              room.occupants.map(user => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{room.roomId}</td>
                  <td>{room.floor}</td>
                  <td>{user.phone}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {groupedData[type].every(room => room.occupants.length === 0) && (
          <p>No occupants yet.</p>
        )}
      </div>
    ))}
  </div>
);

}
