const express = require('express');
const router = express.Router();
const News = require('../models/News');

router.get('/', async (req, res) => {
  const latestNews = await News.find().sort({ createdAt: -1 }).limit(3);
  res.render('index', { latestNews });
});

module.exports = router;