import express from 'express';
import Message from '../models/Message.js';

const router = express.Router();

// Get messages for a room
router.get('/:room', async (req, res) => {
  try {
    const { room } = req.params;
    const { limit = 50, skip = 0 } = req.query;

    const messages = await Message.find({ room })
      .sort({ timestamp: -1 })
      .skip(parseInt(skip))
      .limit(parseInt(limit));

    res.json({
      success: true,
      messages: messages.reverse(),
      count: messages.length,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete old messages (cleanup)
router.delete('/:room', async (req, res) => {
  try {
    const { room } = req.params;
    const result = await Message.deleteMany({ room });

    res.json({
      success: true,
      deletedCount: result.deletedCount,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

export default router;
