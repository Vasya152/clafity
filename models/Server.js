const mongoose = require('mongoose');

const ServerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  game: { type: mongoose.Schema.Types.ObjectId, ref: 'Game' },
  ip: { type: String, required: true },
  status: { type: String, enum: ['online', 'offline'], default: 'offline' },
  players: { type: Number, default: 0 },
  maxPlayers: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Server', ServerSchema);