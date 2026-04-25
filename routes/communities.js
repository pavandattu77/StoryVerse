const express = require('express');
const Community = require('../models/Community');
const router = express.Router();

// Get all communities
router.get('/', async (req, res) => {
  try {
    const communities = await Community.find();
    res.json(communities);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed initial communities
router.post('/seed', async (req, res) => {
    try {
        const count = await Community.countDocuments();
        if (count === 0) {
            await Community.insertMany([
                { name: 'Fantasy Writers Guild', description: 'Where dragons, elves, and magic thrive. Share your fantasy world.' },
                { name: 'Sci-Fi Universe', description: 'For lovers of the cosmos, AI, and futuristic ideas.' },
                { name: 'Romantic Realms', description: 'Discuss plotlines, tropes, and characters in romance storytelling.' },
                { name: 'Mystery & Thriller Room', description: 'Unravel clues, plot twists, and page-turners.' }
            ]);
            res.json({ message: 'Communities seeded' });
        } else {
            res.json({ message: 'Communities already exist' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
