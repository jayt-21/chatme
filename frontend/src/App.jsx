import React from 'react';
import { SocketProvider } from './context/SocketContext';
import { ChatProvider, useChat } from './context/ChatContext';
import JoinRoom from './pages/JoinRoom';
import ChatRoom from './pages/ChatRoom';
import './index.css';

// Main app component
const AppContent = () => {
  const { isJoined } = useChat();
  return isJoined ? <ChatRoom /> : <JoinRoom />;
};

function App() {
  return (
    <SocketProvider>
      <ChatProvider>
        <AppContent />
      </ChatProvider>
    </SocketProvider>
  );
}

export default App;
