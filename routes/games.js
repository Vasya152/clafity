const express = require('express');
const router = express.Router();
const Game = require('../models/Game');

router.get('/', async (req, res) => {
  const games = await Game.find().sort({ createdAt: -1 });
  res.render('games', { games });
});

module.exports = router;