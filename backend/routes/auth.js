const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { body, validationResult } = require('express-validator');
const fs = require('fs');
const path = require('path');

const router = express.Router();

// File-based storage
const DATA_FILE = path.join(__dirname, '../data.json');

const readData = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { users: [] };
  }
};

const writeData = (data) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
};

// Generate JWT token
const generateToken = (userId) => {
  return jwt.sign({ userId }, 'your-secret-key-change-this-in-production', {
    expiresIn: '7d'
  });
};

// @route   POST /api/auth/signup
// @desc    Register a new user
// @access  Public
router.post('/signup', [
  body('fullName').trim().isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('userType').isIn(['patient', 'therapist']).withMessage('User type must be patient or therapist')
], async (req, res) => {
  console.log('Signup request received:', req.body);
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log('Validation errors:', errors.array());
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { fullName, email, password, userType, licenseNumber, specialization, yearsOfExperience } = req.body;

    // Additional validation for therapists
    if (userType === 'therapist') {
      if (!licenseNumber || !specialization || !yearsOfExperience) {
        console.log('Therapist validation failed: missing required fields');
        return res.status(400).json({
          message: 'Validation failed',
          errors: [{ msg: 'License number, specialization, and years of experience are required for therapists' }]
        });
      }
    }

    const data = readData();
    console.log('Current data from file:', data);

    // Check if user already exists
    const existingUser = data.users.find(user => user.email === email);
    if (existingUser) {
      console.log('User already exists with email:', email);
      return res.status(400).json({ message: 'User already exists with this email' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    console.log('Password hashed successfully');

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      fullName,
      email,
      password: hashedPassword,
      userType,
      ...(userType === 'therapist' && {
        licenseNumber,
        specialization,
        yearsOfExperience: parseInt(yearsOfExperience)
      }),
      isProfileComplete: false,
      createdAt: new Date().toISOString()
    };

    console.log('New user object created:', { ...newUser, password: '[HIDDEN]' });

    data.users.push(newUser);
    writeData(data);
    console.log('User data written to file successfully');

    // Generate token
    const token = generateToken(newUser.id);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        userType: newUser.userType
      }
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error during signup' });
  }
});

// @route   POST /api/auth/login
// @desc    Authenticate user and get token
// @access  Public
router.post('/login', [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').exists().withMessage('Password is required'),
  body('expectedRole').isIn(['patient', 'therapist']).withMessage('Expected role must be patient or therapist')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { email, password, expectedRole } = req.body;

    const data = readData();

    // Find user by email
    const user = data.users.find(user => user.email === email);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if user's role matches expected role
    if (user.userType !== expectedRole) {
      return res.status(403).json({
        message: `This account is registered as a ${user.userType}. Please use the ${user.userType} login.`,
        userRole: user.userType
      });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user.id);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// @route   GET /api/auth/me
// @desc    Get current user info
// @access  Private
router.get('/me', (req, res) => {
  // This would typically use middleware to verify token
  // For now, return a placeholder
  res.json({ message: 'User info endpoint - requires auth middleware implementation' });
});

module.exports = router;