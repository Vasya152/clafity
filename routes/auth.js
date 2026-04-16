const express = require('express');
const router = express.Router();
const passport = require('passport');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Страница логина
router.get('/login', (req, res) => res.render('login'));

// Обработка логина
router.post('/login', passport.authenticate('local', {
  successRedirect: '/',
  failureRedirect: '/auth/login',
  failureFlash: false // можно подключить connect-flash для сообщений
}));

// Страница регистрации
router.get('/register', (req, res) => res.render('register'));

// Обработка регистрации
router.post('/register', async (req, res) => {
  try {
    const { username, email, password, password2 } = req.body;
    if (password !== password2) {
      return res.render('register', { error: 'Пароли не совпадают' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.render('register', { error: 'Email уже используется' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();
    res.redirect('/auth/login');
  } catch (err) {
    console.error(err);
    res.render('register', { error: 'Ошибка регистрации' });
  }
});

// Выход
router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);
    res.redirect('/');
  });
});

module.exports = router;