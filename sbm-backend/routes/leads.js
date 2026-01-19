const express = require('express');
const router = express.Router();
const db = require('../db');

// GET all leads
router.get('/', async (req, res) => {
  try {
    const leads = await db('leads').select('*').orderBy('created_at', 'desc');
    res.json(leads);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error fetching leads' });
  }
});

// CREATE lead
router.post('/', async (req, res) => {
  const { name, email, source, campaign, status } = req.body;
  try {
    const [id] = await db('leads').insert({ name, email, source, campaign, status });
    const lead = await db('leads').where({ id }).first();
    res.status(201).json(lead);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating lead' });
  }
});

// UPDATE lead
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { name, email, source, campaign, status } = req.body;
  try {
    await db('leads').where({ id }).update({ name, email, source, campaign, status });
    const updated = await db('leads').where({ id }).first();
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error updating lead' });
  }
});

// DELETE lead
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db('leads').where({ id }).del();
    res.json({ message: 'Lead deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error deleting lead' });
  }
});

module.exports = router;
