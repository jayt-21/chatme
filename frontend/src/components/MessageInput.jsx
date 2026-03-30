import React, { useState, useRef, useEffect } from 'react';

// Input form for sending messages with typing indicator
const MessageInput = ({ room, socket }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef(null);

  const handleTyping = (e) => {
    setMessage(e.target.value);

    // Send typing indicator
    if (!isTyping && socket) {
      setIsTyping(true);
      socket.emit('typing', { room });
    }

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Stop typing after 3 seconds
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      socket?.emit('stopTyping', { room });
    }, 3000);
  };

  const handleSendMessage = (e) => {
    e.preventDefault();

    if (message.trim() && socket) {
      socket.emit('message', { content: message, room });
      setMessage('');
      setIsTyping(false);

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    }
  };

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  return (
    <form onSubmit={handleSendMessage} className="message-form">
      <input
        type="text"
        value={message}
        onChange={handleTyping}
        placeholder="Type message..."
        maxLength={500}
      />
      <button type="submit" disabled={!message.trim()}>Send</button>
    </form>
  );
};

export default MessageInput;
