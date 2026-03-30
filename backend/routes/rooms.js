import express from 'express';

const router = express.Router();

// Get available rooms (sample rooms)
router.get('/', (req, res) => {
  const rooms = [
    { id: 'general', name: 'General', description: 'General discussion' },
    { id: 'random', name: 'Random', description: 'Off-topic chat' },
    { id: 'tech', name: 'Tech', description: 'Technology discussion' },
    { id: 'gaming', name: 'Gaming', description: 'Gaming chat' },
  ];

  res.json({
    success: true,
    rooms,
  });
});

export default router;
