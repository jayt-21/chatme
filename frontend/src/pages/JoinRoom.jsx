import React, { useState } from 'react';
import { useSocket } from '../context/SocketContext';
import { useChat } from '../context/ChatContext';

// Room selection page - user enters username and selects a room
const JoinRoom = () => {
  const [localUsername, setLocalUsername] = useState('');
  const [selectedRoom, setSelectedRoom] = useState('general');
  const [rooms] = useState([
    { id: 'general', name: 'General' },
    { id: 'random', name: 'Random' },
    { id: 'tech', name: 'Tech' },
    { id: 'gaming', name: 'Gaming' },
  ]);

  const { socket } = useSocket();
  const { setUsername, setRoom, setIsJoined } = useChat();

  const handleJoinRoom = (e) => {
    e.preventDefault();

    if (!localUsername.trim()) {
      alert('Please enter a username');
      return;
    }

    setUsername(localUsername);
    setRoom(selectedRoom);
    setIsJoined(true);

    if (socket) {
      socket.emit('join', {
        username: localUsername,
        room: selectedRoom,
      });
    }
  };

  return (
    <div className="join-container">
      <div className="join-box">
        <h1>ChatMe</h1>
        <p>Enter username and select a room</p>

        <form onSubmit={handleJoinRoom}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              value={localUsername}
              onChange={(e) => setLocalUsername(e.target.value)}
              placeholder="Enter your name"
              maxLength={20}
            />
          </div>

          <div className="form-group">
            <label>Select Room:</label>
            <div className="room-buttons">
              {rooms.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRoom(r.id)}
                  className={selectedRoom === r.id ? 'btn-active' : 'btn'}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>

          <button type="submit" className="btn-submit">Join Room</button>
        </form>
      </div>
    </div>
  );
};

export default JoinRoom;
