// cleanup.js
const fs = require('fs');

// Read db.json
const db = JSON.parse(fs.readFileSync('db.json', 'utf8'));

// Get all valid user IDs
const validUserIds = db.users.map(user => user.id);

// Filter out invalid occupant IDs in each room
db.rooms.forEach(room => {
  room.occupants = room.occupants.filter(id => validUserIds.includes(id));
});

// Write cleaned data back to db.json
fs.writeFileSync('db.json', JSON.stringify(db, null, 2), 'utf8');

console.log('✅ Cleaned up room occupants successfully!');
