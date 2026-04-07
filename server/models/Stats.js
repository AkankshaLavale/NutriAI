const mongoose = require('mongoose');

const StatsSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    unique: true,
    default: 'user_1'
  },
  calories: { type: Number, default: 0 },
  targetCalories: { type: Number, default: 2000 },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fats: { type: Number, default: 0 },
  water: { type: Number, default: 0 },
  streak: { type: Number, default: 1 }
});

module.exports = mongoose.model('Stats', StatsSchema);
