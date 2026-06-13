import express from 'express';
import cors from 'cors';
import gemstones from './gemstones.js';
import { recommendGemstones } from './recommendGem.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
// GET /api/gemstones
app.get('/api/gemstones', (req, res) => {
  res.json(gemstones);
});

// POST /api/recommend
app.post('/api/recommend', (req, res) => {
  const { zodiacSign, personality, goal } = req.body;

  // Simple validation
  if (!zodiacSign || !personality || !goal) {
    return res.status(400).json({
      error: "Missing required fields: zodiacSign, personality, and goal are required."
    });
  }

  try {
    const recommendations = recommendGemstones({ zodiacSign, personality, goal });
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate gemstone recommendations." });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
