const express = require('express');
const Story = require('../models/Story');
const router = express.Router();

// Get all stories
router.get('/', async (req, res) => {
  try {
    const sortOption = req.query.sort || 'latest';
    let sortObj = { createdAt: -1 };
    
    if (sortOption === 'popular') sortObj = { _id: 1 }; // Dummy sorting
    if (sortOption === 'top-rated') sortObj = { title: 1 }; // Dummy sorting
    
    let query = {};
    if (req.query.search) {
       query = { title: { $regex: req.query.search, $options: 'i' } };
    }

    const stories = await Story.find(query).sort(sortObj);
    res.json(stories);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create a new story
router.post('/', async (req, res) => {
  try {
    const { title, description, content } = req.body;
    const newStory = new Story({
      title,
      description,
      content,
      // hardcoding coverImage for demo purposes
      coverImage: 'img/background.jpg'
    });
    const story = await newStory.save();
    res.json(story);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Seed Initial Stories if empty
router.post('/seed', async (req, res) => {
    try {
        const count = await Story.countDocuments();
        if (count === 0) {
            await Story.insertMany([
                { title: 'Beneath the Crimson Sky', description: 'A tale of lost love and ancient magic in a war-torn kingdom.', content: '...' },
                { title: 'Letters from Tomorrow', description: 'What would you do if you received a letter from your future self?', content: '...' },
                { title: 'The Clockmaker\'s Secret', description: 'In the quiet corner of a bustling city, a clock ticks in reverse.', content: '...' },
                { title: 'Whispers of the Deep', description: 'Marine biologist Dr. Chen discovers an ancient language in whale songs.', content: '...' }
            ]);
            res.json({ message: 'Stories seeded' });
        } else {
            res.json({ message: 'Stories already exist' });
        }
    } catch(err) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;
