import React, { useEffect, useRef } from 'react';

// Display messages with auto-scroll
const ChatBox = ({ messages, currentUsername, typingUsers }) => {
  const endRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typingUsers]);

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="messages-box">
      {messages.length === 0 ? (
        <div className="empty-message">No messages yet</div>
      ) : (
        messages.map((msg, index) => {
          const isOwnMessage = msg.username === currentUsername;
          return (
            <div key={index} className={`message ${isOwnMessage ? 'own' : 'other'}`}>
              <div className="message-header">
                <span className="username">{msg.username}</span>
                <span className="time">{formatTime(msg.timestamp)}</span>
              </div>
              <div className="message-content">{msg.content}</div>
            </div>
          );
        })
      )}

      {/* Typing indicator */}
      {typingUsers.size > 0 && (
        <div className="typing-indicator">
          {Array.from(typingUsers).join(', ')} typing...
        </div>
      )}

      <div ref={endRef} />
    </div>
  );
};

export default ChatBox;
