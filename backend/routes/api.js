const express = require('express');
const router = express.Router();
const Content = require('../models/Content');

// Get all content
router.get('/content', async (req, res) => {
  try {
    const contents = await Content.find({});
    const responseData = {};
    contents.forEach(c => {
      responseData[c.key] = c.value;
    });
    res.json(responseData);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

// Seed data route for testing
router.post('/seed', async (req, res) => {
  try {
    const seedData = [
      { key: 'hero_title', value: 'Titanobova Private Limited' },
      { key: 'hero_subtitle', value: 'The Digital Headquarters of Rajkumar' },
      { key: 'founder_role', value: 'AI Engineer | UI/UX Designer | Full-Stack Developer' },
      { key: 'porsche_model_path', value: '/models/porsche_911.glb' },
      { key: 'burj_khalifa_path', value: '/models/burj_khalifa.glb' },
      { key: 'taj_mahal_path', value: '/models/taj_mahal.glb' }
    ];
    await Content.deleteMany({});
    await Content.insertMany(seedData);
    res.json({ message: 'Database seeded successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
