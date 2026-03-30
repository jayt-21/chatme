import React, { createContext, useContext, useState, useCallback } from 'react';

const ChatContext = createContext();

// Global state for chat application
export const ChatProvider = ({ children }) => {
  const [username, setUsername] = useState('');
  const [room, setRoom] = useState('');
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [isJoined, setIsJoined] = useState(false);
  const [typingUsers, setTypingUsers] = useState(new Set());

  const addMessage = useCallback((message) => {
    setMessages((prev) => [...prev, message]);
  }, []);

  const setPreviousMessages = useCallback((msgs) => {
    setMessages(msgs);
  }, []);

  const addTypingUser = useCallback((username) => {
    setTypingUsers((prev) => new Set([...prev, username]));
  }, []);

  const removeTypingUser = useCallback((username) => {
    setTypingUsers((prev) => {
      const newSet = new Set(prev);
      newSet.delete(username);
      return newSet;
    });
  }, []);

  return (
    <ChatContext.Provider
      value={{
        username,
        setUsername,
        room,
        setRoom,
        messages,
        addMessage,
        setPreviousMessages,
        users,
        setUsers,
        isJoined,
        setIsJoined,
        typingUsers,
        addTypingUser,
        removeTypingUser,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};
