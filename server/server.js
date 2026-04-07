const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const Stats = require('./models/Stats');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
let useJsonFallback = false;
const fallbackFilePath = path.join(__dirname, 'fallback_db.json');

// Ensure fallback file exists
if (!fs.existsSync(fallbackFilePath)) {
  fs.writeFileSync(fallbackFilePath, JSON.stringify({
    userId: 'user_1',
    calories: 1200,
    targetCalories: 2000,
    protein: 85,
    carbs: 120,
    fats: 40,
    water: 3,
    streak: 4
  }));
}

// Connect to MongoDB Atlas or Local
// You can replace this string with your real MongoDB Atlas connection string
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/nutriai";

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 2000 })
  .then(() => console.log('✅ Connected to MongoDB Backend.'))
  .catch(err => {
    console.warn('⚠️ MongoDB connection failed. Switching to local JSON fallback database.');
    useJsonFallback = true;
  });

// GET /api/daily-stats -> Fetch User Stats
app.get('/api/daily-stats', async (req, res) => {
  try {
    if (useJsonFallback) {
      const data = JSON.parse(fs.readFileSync(fallbackFilePath, 'utf8'));
      return res.json(data);
    }

    let userStats = await Stats.findOne({ userId: 'user_1' });
    if (!userStats) {
      // First time initialization
      userStats = new Stats({
        userId: 'user_1',
        calories: 1200,
        targetCalories: 2000,
        protein: 85,
        carbs: 120,
        fats: 40,
        water: 3,
        streak: 4
      });
      await userStats.save();
    }
    res.json(userStats);
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Failed to fetch daily stats.' });
  }
});

// POST /api/add-food -> Add food macros to user stats
app.post('/api/add-food', async (req, res) => {
  try {
    const { calories, protein, carbs, fats } = req.body;

    if (useJsonFallback) {
      const data = JSON.parse(fs.readFileSync(fallbackFilePath, 'utf8'));
      data.calories += (calories || 0);
      data.protein += (protein || 0);
      data.carbs += (carbs || 0);
      data.fats += (fats || 0);
      
      fs.writeFileSync(fallbackFilePath, JSON.stringify(data, null, 2));
      return res.json(data);
    }

    // Atomic MongoDB Update
    const updatedStats = await Stats.findOneAndUpdate(
      { userId: 'user_1' },
      { 
        $inc: { 
          calories: calories || 0, 
          protein: protein || 0, 
          carbs: carbs || 0, 
          fats: fats || 0 
        } 
      },
      { new: true, upsert: true }
    );

    res.json(updatedStats);
  } catch (err) {
    console.error('Error adding food:', err);
    res.status(500).json({ error: 'Failed to update stats.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
