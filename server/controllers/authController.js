const User = require('../models/User');
const { generateToken } = require('../utils/tokenUtils');

// @desc    Register new user
// @route   POST /api/auth/signup
// @access  Public
const signup = async (req, res, next) => {
  try {
    const { firstName, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Email is already registered'
      });
    }

    // Create new user (password will be hashed by pre-save hook)
    const user = await User.create({
      firstName,
      email,
      password,
      role: 'employee' // Default role
    });

    // Generate token
    const token = generateToken(user._id, user.email, user.role);

    // Return user data (excluding password)
    const userData = {
      id: user._id,
      firstName: user.firstName,
      email: user.email,
      role: user.role,
      tasks: user.tasks,
      taskCounts: user.taskCounts,
      createdAt: user.createdAt
    };

    res.status(201).json({
      success: true,
      token,
      user: userData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordMatch = await user.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Generate token
    const token = generateToken(user._id, user.email, user.role);

    // Return user data (excluding password)
    const userData = {
      id: user._id,
      firstName: user.firstName,
      email: user.email,
      role: user.role,
      tasks: user.tasks,
      taskCounts: user.taskCounts,
      createdAt: user.createdAt
    };

    res.status(200).json({
      success: true,
      token,
      user: userData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
  try {
    // req.user is set by protect middleware
    const user = await User.findById(req.user.userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    const userData = {
      id: user._id,
      firstName: user.firstName,
      email: user.email,
      role: user.role,
      tasks: user.tasks,
      taskCounts: user.taskCounts,
      createdAt: user.createdAt
    };

    res.status(200).json({
      success: true,
      user: userData
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = async (req, res) => {
  // Since we're using JWT, logout is handled on the client side by removing the token
  // This endpoint is mainly for consistency and could be used for blacklisting tokens if needed
  res.status(200).json({
    success: true,
    message: 'Logged out successfully'
  });
};

module.exports = {
  signup,
  login,
  getMe,
  logout
};
