const express = require('express');
const router = express.Router();
const Server = require('../models/Server');

router.get('/', async (req, res) => {
  const servers = await Server.find().populate('game').sort({ createdAt: -1 });
  res.render('servers', { servers });
});

module.exports = router;