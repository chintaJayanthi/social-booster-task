const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://api.quotable.io/random');
    const { content, author } = response.data;
    res.json({ text: content, author });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching quote' });
  }
});

module.exports = router;
