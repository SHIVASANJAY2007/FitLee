// server.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
require('dotenv').config(); // ✅ Load environment variables

const User = require('./user'); // Mongoose model

const app = express();

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------
const PORT = process.env.PORT || 5000;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// JWT secret: prefer the environment variable; fall back to an ephemeral
// random secret in dev so the app still boots without configuration.
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
if (!process.env.JWT_SECRET) {
  console.warn('⚠️  JWT_SECRET is not set — using an ephemeral random secret. Tokens will be invalidated on restart. Set JWT_SECRET in .env for production.');
}
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

// ---------------------------------------------------------------------------
// Middleware
// ---------------------------------------------------------------------------
app.use(cors({ origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true }));
app.use(express.json({ limit: '1mb' }));

// Basic security headers (no external dependency needed)
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-XSS-Protection', '0'); // rely on modern CSP instead of the legacy header
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

// Simple in-memory sliding-window rate limiter (per IP).
const rateLimitBuckets = new Map();
function rateLimit({ windowMs = 15 * 60 * 1000, max = 100 } = {}) {
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const bucket = rateLimitBuckets.get(ip);
    if (!bucket || bucket.resetAt <= now) {
      rateLimitBuckets.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    bucket.count += 1;
    if (bucket.count > max) {
      return res.status(429).json({ message: 'Too many requests. Please try again later.' });
    }
    next();
  };
}
// Prune expired buckets so the map doesn't grow unbounded.
setInterval(() => {
  const now = Date.now();
  for (const [ip, bucket] of rateLimitBuckets) {
    if (bucket.resetAt <= now) rateLimitBuckets.delete(ip);
  }
}, 10 * 60 * 1000).unref();

// ---------------------------------------------------------------------------
// Password hashing — Node's built-in scrypt (memory-hard KDF) with
// constant-time comparison. No external bcrypt dependency required.
// ---------------------------------------------------------------------------
const SCRYPT_KEYLEN = 64;
const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1 };

function scryptAsync(password, salt, keylen, params) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, keylen, params, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

async function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = await scryptAsync(password, salt, SCRYPT_KEYLEN, SCRYPT_PARAMS);
  return `scrypt$${SCRYPT_PARAMS.N}$${SCRYPT_PARAMS.r}$${SCRYPT_PARAMS.p}$${salt}$${derivedKey.toString('hex')}`;
}

async function verifyPassword(password, stored) {
  const parts = stored.split('$');
  if (parts.length !== 6 || parts[0] !== 'scrypt') return false;
  const [, n, r, p, salt, hashHex] = parts;
  const derivedKey = await scryptAsync(password, salt, SCRYPT_KEYLEN, { N: Number(n), r: Number(r), p: Number(p) });
  const expected = Buffer.from(hashHex, 'hex');
  return derivedKey.length === expected.length && crypto.timingSafeEqual(derivedKey, expected);
}

// ---------------------------------------------------------------------------
// Auth helpers
// ---------------------------------------------------------------------------
function signToken(user) {
  return jwt.sign({ sub: user._id.toString() }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

function sanitizeUser(user) {
  const obj = user.toObject ? user.toObject() : { ...user };
  delete obj.password;
  delete obj.__v;
  return obj;
}

function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Authentication required' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session. Please log in again.' });
  }
}

// ---------------------------------------------------------------------------
// MongoDB Connection
// ---------------------------------------------------------------------------
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/user')
  .then(() => console.log('✅ Connected to MongoDB (user database)'))
  .catch(err => console.error('❌ MongoDB connection error:', err.message));

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------
// 🧾 Signup Route
app.post('/api/signup', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }), async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({ message: 'Full name is required' });
    }
    if (!EMAIL_RE.test(normalizedEmail)) {
      return res.status(400).json({ message: 'A valid email address is required' });
    }
    if (typeof password !== 'string' || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) return res.status(409).json({ message: 'Email already exists' });

    const passwordHash = await hashPassword(password);
    const newUser = await User.create({ name: name.trim(), email: normalizedEmail, password: passwordHash });
    res.status(201).json({ token: signToken(newUser), user: sanitizeUser(newUser) });
  } catch (err) {
    // Unique-index race (two signups for the same email at once)
    if (err && err.code === 11000) {
      return res.status(409).json({ message: 'Email already exists' });
    }
    console.error('Signup error:', err.message);
    res.status(500).json({ message: 'Signup failed. Please try again.' });
  }
});

// 🔐 Login Route
app.post('/api/login', rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }), async (req, res) => {
  try {
    const { email, password } = req.body || {};
    const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';

    if (!normalizedEmail || typeof password !== 'string' || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: normalizedEmail });
    const valid = user && (await verifyPassword(password, user.password));
    if (!user || !valid) {
      // Identical response for unknown email vs wrong password (no user enumeration)
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({ token: signToken(user), user: sanitizeUser(user) });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Login failed. Please try again.' });
  }
});

// 👤 Restore session (validate stored token and return fresh user data)
app.get('/api/me', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    if (!user) return res.status(401).json({ message: 'Account no longer exists' });
    res.json({ user: sanitizeUser(user) });
  } catch (err) {
    console.error('Session restore error:', err.message);
    res.status(500).json({ message: 'Could not restore session' });
  }
});

// 💬 ChatGPT Route
app.post('/api/chat', async (req, res) => {
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }
  if (message.length > 4000) {
    return res.status(400).json({ error: 'Message is too long (max 4000 characters)' });
  }
  if (!process.env.OPENAI_API_KEY) {
    return res.status(503).json({ error: 'Chat service is not configured (missing OPENAI_API_KEY)' });
  }

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [{ role: 'user', content: message }],
        max_tokens: 600,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`, // ✅ from .env
        },
        timeout: 30000,
      }
    );

    res.json({ reply: response.data.choices[0].message.content });
  } catch (error) {
    // Map upstream errors to sensible status codes without leaking internals
    const status = error.response?.status;
    if (status === 401) return res.status(502).json({ error: 'Chat service authentication failed' });
    if (status === 429) return res.status(503).json({ error: 'Chat service is rate limited. Please try again later.' });
    if (status >= 500) return res.status(502).json({ error: 'Chat service is temporarily unavailable' });
    if (error.code === 'ECONNABORTED') return res.status(504).json({ error: 'Chat service timed out. Please try again.' });
    console.error('Chat API error:', error.response?.data || error.message);
    res.status(500).json({ error: 'Failed to connect to ChatGPT API' });
  }
});

// 🌍 Health check route (fixes "Cannot GET /")
app.get('/', (req, res) => {
  res.send('✅ API is running...');
});

// ▶️ Start server (only when run directly, so tests can import the app)
if (require.main === module) {
  app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
}

module.exports = { app, hashPassword, verifyPassword, signToken, JWT_SECRET };
