// server/routes/api.js
const express = require('express');
const axios = require('axios');
const router = express.Router();
const Search = require('../models/Search');

// simple auth guard
function ensureAuth(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) return next();
  return res.status(401).json({ message: 'Unauthorized' });
}

// GET /api/me
router.get('/me', (req, res) => {
  if (req.isAuthenticated && req.isAuthenticated()) return res.json({ user: req.user });
  return res.json({ user: null });
});

// POST /api/search - calls Unsplash and saves search if logged in
router.post('/search', ensureAuth, async (req, res) => {
  const { term } = req.body || {};
  if (!term) return res.status(400).json({ message: 'Missing term' });

  try {
    // save
    if (req.user && req.user._id) {
      await Search.create({ userId: req.user._id, term });
    }

    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(term)}&per_page=12&client_id=${process.env.UNSPLASH_ACCESS_KEY}`;
    const r = await axios.get(url);
    return res.json(r.data);
  } catch (err) {
    console.error('Search error:', err.message);
    return res.status(500).json({ message: 'Search failed' });
  }
});

// GET /api/top-searches
router.get('/top-searches', async (req, res) => {
  try {
    const agg = await Search.aggregate([
      { $group: { _id: '$term', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    return res.json(agg.map(a => ({ term: a._id, count: a.count })));
  } catch (e) {
    return res.json([]);
  }
});

// GET /api/history
router.get('/history', ensureAuth, async (req, res) => {
  try {
    const history = await Search.find({ userId: req.user._id }).sort({ timestamp: -1 }).limit(20);
    return res.json(history);
  } catch (e) {
    return res.json([]);
  }
});

module.exports = router;
