const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./user'); // Import your model

const app = express();
app.use(express.json());
app.use(cors());

// 🔌 Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/user', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB (user database)'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// 🧾 Signup Route
app.post('/api/signup', async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'Email already exists' });

    const newUser = await User.create({ name, email, password });
    res.status(201).json(newUser);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 🔐 Login Route
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user || user.password !== password)
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ▶️ Start server
app.listen(5000, () => console.log('🚀 Backend running on http://localhost:5000'));
