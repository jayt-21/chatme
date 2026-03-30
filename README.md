# ChatMe - Real-time Chat Application

A minimal MERN stack chat application with real-time messaging using Socket.io.

## Features

- **Real-time messaging** - WebSocket communication with Socket.io
- **Multiple chat rooms** - Join different discussion channels
- **Online users list** - See who's in the room
- **Typing indicators** - See when others are typing
- **Message persistence** - Save messages to MongoDB
- **Clean UI** - Simple and minimal interface

## Tech Stack

- **Backend**: Node.js + Express + Socket.io
- **Frontend**: React
- **Database**: MongoDB
- **Styling**: Plain CSS

## Prerequisites

- Node.js (v14+)
- MongoDB (local or cloud)
- npm

## Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create or update `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/chatme
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

### 2. Frontend Setup

Open a new terminal:
```bash
cd frontend
npm install
```

Create or update `.env` file:
```env
REACT_APP_API_BASE_URL=http://localhost:5000
```

Start frontend:
```bash
npm start
```

## Usage

1. Open `http://localhost:3000` in your browser
2. Enter a username
3. Select a room (General, Random, Tech, or Gaming)
4. Click "Join Room"
5. Send and receive messages in real-time
6. See online users in the sidebar
7. Watch typing indicators when others type

## Project Structure

```
backend/
├── server.js              # Express + Socket.io setup
├── handlers/
│   └── socketHandler.js   # WebSocket event handlers
├── models/
│   └── Message.js         # MongoDB message schema
├── routes/
│   ├── messages.js        # Message API routes
│   └── rooms.js           # Room API routes
└── package.json

frontend/
├── src/
│   ├── pages/
│   │   ├── JoinRoom.jsx   # Room selection page
│   │   └── ChatRoom.jsx   # Main chat page
│   ├── components/
│   │   ├── ChatBox.jsx    # Message display
│   │   ├── MessageInput.jsx # Input form
│   │   └── UserList.jsx   # Online users
│   ├── context/
│   │   ├── SocketContext.jsx # Socket.io setup
│   │   └── ChatContext.jsx   # Chat state
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
└── public/
```

## API Routes

- `GET /api/rooms` - Get available rooms
- `GET /api/messages/:room` - Get messages for a room
- `DELETE /api/messages/:room` - Delete all messages in a room

## Socket Events

**Client → Server:**
- `join` - Join a room with username
- `message` - Send a message
- `typing` - User started typing
- `stopTyping` - User stopped typing

**Server → Client:**
- `userJoined` - Welcome message
- `userList` - List of online users
- `message` - New message
- `notification` - Join/leave notifications
- `userTyping` / `userStoppedTyping` - Typing indicators
- `previousMessages` - Chat history

## Notes

- Messages are stored in MongoDB (optional - app works without it)
- Typing indicator shows after 500ms
- Max message length: 500 characters
- Max username length: 20 characters
- Rooms are predefined: general, random, tech, gaming

## MongoDB (Optional)

To enable message persistence:

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/chatme
```

**MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/chatme
```

## Troubleshooting

**Port already in use:**
```bash
# Change PORT in backend/.env
PORT=5001
```

**MongoDB connection error:**
- Ensure MongoDB is running
- Check connection string in .env

**Frontend can't connect to backend:**
- Verify backend is running on port 5000
- Check REACT_APP_API_BASE_URL in frontend/.env

## License

MIT
