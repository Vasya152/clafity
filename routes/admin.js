const express = require('express');
const router = express.Router();
const Game = require('../models/Game');
const Server = require('../models/Server');
const News = require('../models/News');

// Middleware проверки админа
function ensureAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user.isAdmin) return next();
  res.status(403).send('Доступ запрещён');
}

// Главная админки
router.get('/', ensureAdmin, (req, res) => {
  res.render('admin/dashboard');
});

// ----- Управление играми -----
router.get('/games', ensureAdmin, async (req, res) => {
  const games = await Game.find().sort({ createdAt: -1 });
  res.render('admin/games', { games });
});

router.post('/games', ensureAdmin, async (req, res) => {
  const { title, description, imageUrl } = req.body;
  await Game.create({ title, description, imageUrl });
  res.redirect('/admin/games');
});

router.post('/games/:id/delete', ensureAdmin, async (req, res) => {
  await Game.findByIdAndDelete(req.params.id);
  res.redirect('/admin/games');
});

// ----- Управление серверами -----
router.get('/servers', ensureAdmin, async (req, res) => {
  const servers = await Server.find().populate('game');
  const games = await Game.find();
  res.render('admin/servers', { servers, games });
});

router.post('/servers', ensureAdmin, async (req, res) => {
  const { name, game, ip, status, players, maxPlayers } = req.body;
  await Server.create({ name, game, ip, status, players, maxPlayers });
  res.redirect('/admin/servers');
});

router.post('/servers/:id/delete', ensureAdmin, async (req, res) => {
  await Server.findByIdAndDelete(req.params.id);
  res.redirect('/admin/servers');
});

// ----- Управление новостями -----
router.get('/news', ensureAdmin, async (req, res) => {
  const news = await News.find().sort({ createdAt: -1 });
  res.render('admin/news', { news });
});

router.post('/news', ensureAdmin, async (req, res) => {
  const { title, content, imageUrl } = req.body;
  await News.create({ title, content, imageUrl });
  res.redirect('/admin/news');
});

router.post('/news/:id/delete', ensureAdmin, async (req, res) => {
  await News.findByIdAndDelete(req.params.id);
  res.redirect('/admin/news');
});

module.exports = router;