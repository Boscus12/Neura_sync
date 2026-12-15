const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

// For now, we'll use file-based storage instead of MongoDB
// Comment out MongoDB imports
// const mongoose = require('mongoose');
// const dotenv = require('dotenv');

// Load environment variables (optional)
// dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Simple file-based storage
const DATA_FILE = path.join(__dirname, 'data.json');

// Initialize data file if it doesn't exist
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [] }, null, 2));
}

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/mona', require('./routes/mona'));

// Basic route
app.get('/', (req, res) => {
  res.json({ message: 'Neura Sync Backend API (File-based storage)' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Data stored in: ${DATA_FILE}`);
});