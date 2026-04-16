const express = require('express');
const router = express.Router();
const News = require('../models/News');

router.get('/', async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.render('news', { news });
});

router.get('/:id', async (req, res) => {
  const newsItem = await News.findById(req.params.id);
  if (!newsItem) return res.status(404).send('Новость не найдена');
  res.render('news-single', { news: newsItem });
});

module.exports = router;