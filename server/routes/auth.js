const express = require('express');
const router = express.Router();
const { signup, login, getMe, logout } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { loginValidation, signupValidation, validate } = require('../middleware/validation');
const rateLimit = require('express-rate-limit');

// Rate limiter for signup endpoint (prevent spam registrations)
const signupLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 3, // 3 attempts
  message: {
    success: false,
    message: 'Too many signup attempts, please try again after 15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Rate limiter for login endpoint (prevent brute force)
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  message: {
    success: false,
    message: 'Too many login attempts, please try again after 15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false
});

router.post('/signup', [signupLimiter, ...signupValidation, validate], signup);
router.post('/login', [loginLimiter, ...loginValidation, validate], login);
router.get('/me', protect, getMe);
router.post('/logout', protect, logout);

module.exports = router;
