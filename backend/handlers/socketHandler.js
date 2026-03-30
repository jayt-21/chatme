import Message from '../models/Message.js';

// In-memory storage for users and rooms
const users = new Map();
const rooms = new Map();

export const handleSocketConnection = (socket, io) => {
  // User joins a room
  socket.on('join', async (data) => {
    const { username, room } = data;

    if (!username || !room) {
      socket.emit('error', { message: 'Username and room required' });
      return;
    }

    // Remove user from previous room if exists
    const previousUser = users.get(socket.id);
    if (previousUser) {
      socket.leave(previousUser.room);
      rooms.get(previousUser.room)?.delete(socket.id);
    }

    // Add user to new room
    socket.join(room);
    const user = { userId: socket.id, username, room };
    users.set(socket.id, user);
    if (!rooms.has(room)) rooms.set(room, new Set());
    rooms.get(room).add(socket.id);

    // Notify user joined
    socket.emit('userJoined', { message: `Welcome to ${room}` });

    // Send online users list
    io.to(room).emit('userList', {
      users: Array.from(rooms.get(room) || []).map((id) => ({
        userId: id,
        username: users.get(id)?.username || 'Unknown',
      })),
    });

    // Load previous messages from database (if available)
    try {
      const msgs = await Message.find({ room }).sort({ timestamp: -1 }).limit(50);
      socket.emit('previousMessages', { messages: msgs.reverse() });
    } catch (err) {
      // Database not available - just start fresh, which is fine for chat
      socket.emit('previousMessages', { messages: [] });
    }

    // Notify others in room
    socket.to(room).emit('notification', {
      message: `${username} joined`,
      timestamp: new Date(),
    });
  });

  // User sends message
  socket.on('message', async (data) => {
    const { content, room } = data;
    const user = users.get(socket.id);

    if (!user || !content.trim()) return;

    const message = {
      userId: user.userId,
      username: user.username,
      content,
      room,
      timestamp: new Date(),
    };

    // Save to database (optional, not required for real-time chat)
    try {
      const newMsg = new Message(message);
      await newMsg.save();
      message._id = newMsg._id;
    } catch (err) {
      // MongoDB not required - just broadcast to clients
    }

    // Broadcast to all users in the room immediately
    io.to(room).emit('message', message);
    console.log(`Message from ${user.username} in ${room}: ${content}`);
  });

  // Typing indicator
  socket.on('typing', (data) => {
    const user = users.get(socket.id);
    if (user) socket.to(data.room).emit('userTyping', { username: user.username });
  });

  socket.on('stopTyping', (data) => {
    const user = users.get(socket.id);
    if (user) socket.to(data.room).emit('userStoppedTyping', { username: user.username });
  });

  // User disconnects
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      rooms.get(user.room)?.delete(socket.id);
      io.to(user.room).emit('notification', {
        message: `${user.username} left`,
        timestamp: new Date(),
      });
      io.to(user.room).emit('userList', {
        users: Array.from(rooms.get(user.room) || []).map((id) => ({
          userId: id,
          username: users.get(id)?.username || 'Unknown',
        })),
      });
    }
  });
};
