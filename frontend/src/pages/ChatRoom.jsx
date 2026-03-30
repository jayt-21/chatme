import React, { useEffect } from 'react';
import { useSocket } from '../context/SocketContext';
import { useChat } from '../context/ChatContext';
import ChatBox from '../components/ChatBox';
import MessageInput from '../components/MessageInput';
import UserList from '../components/UserList';

// Main chat interface - displays messages, users, and input
const ChatRoom = () => {
  const { socket } = useSocket();
  const {
    username,
    room,
    users,
    setUsers,
    messages,
    addMessage,
    setPreviousMessages,
    typingUsers,
    addTypingUser,
    removeTypingUser,
    setIsJoined,
    setUsername,
    setRoom,
  } = useChat();

  // Setup socket event listeners
  useEffect(() => {
    if (!socket) return;

    // Load previous messages
    socket.on('previousMessages', (data) => {
      setPreviousMessages(data.messages);
    });

    // Receive new message
    socket.on('message', (message) => {
      addMessage(message);
    });

    // Update user list
    socket.on('userList', (data) => {
      setUsers(data.users);
    });

    // Show notifications
    socket.on('notification', (data) => {
      console.log(data.message);
    });

    // Typing indicators
    socket.on('userTyping', (data) => {
      addTypingUser(data.username);
    });

    socket.on('userStoppedTyping', (data) => {
      removeTypingUser(data.username);
    });

    return () => {
      socket.off('previousMessages');
      socket.off('message');
      socket.off('userList');
      socket.off('notification');
      socket.off('userTyping');
      socket.off('userStoppedTyping');
    };
  }, [socket, addMessage, setPreviousMessages, setUsers, addTypingUser, removeTypingUser]);

  const handleLeaveRoom = () => {
    if (socket) {
      socket.disconnect();
    }
    setIsJoined(false);
    setUsername('');
    setRoom('');
    window.location.reload();
  };

  return (
    <div className="chat-container">
      {/* Header */}
      <header className="chat-header">
        <div>
          <h1>{room}</h1>
          <p>Logged in as: {username}</p>
        </div>
        <button onClick={handleLeaveRoom} className="btn-leave">Leave</button>
      </header>

      {/* Main chat area */}
      <div className="chat-main">
        {/* Messages */}
        <div className="messages-section">
          <ChatBox messages={messages} currentUsername={username} typingUsers={typingUsers} />
          <MessageInput room={room} socket={socket} />
        </div>

        {/* Users sidebar */}
        <div className="users-sidebar">
          <h3>Online ({users.length})</h3>
          <UserList users={users} currentUsername={username} />
        </div>
      </div>
    </div>
  );
};

export default ChatRoom;
