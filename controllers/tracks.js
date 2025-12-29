
const express = require('express');
const Track = require('../models/track');
const router = express.Router();

// POST + /pets/
router.post('/', async (req, res) => {
  try {
    const track = await Track.create(req.body);
    res.status(201).json({ track });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'failed to create track' });
  }
});

router.get('/', async (req, res) => {
  try {
    const track = await Track.find({});

    res.status(200).json({ track });
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Failed to get track' });
  }
});

router.get('/:id', async (req, res) => {
  try {

    const { id } = req.params;
    const track = await Track.findById(id);

    if (!track) {
      res.status(404).json({ error: 'track not Found' });
    } else {

      res.status(200).json({ track });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'failed to get track' });
  }
});

router.delete('/:id', async (req, res) => {
  try {

    const { id } = req.params;
    const track = await Track.findByIdAndDelete(id);

    if(!track){res.status(404).json({ error: 'track not Found' });}
    else{res.status(200).json({ track });}


  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'failed to delete track' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.body)
    const track = await Track.findByIdAndUpdate(id, req.body, { new: true });
    if (!track) {
      res.status(404).json({ error: 'track not found' });
    } else {
      res.status(200).json({ track });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: 'Failed to update track' });
  }
});

// export the router
module.exports = router;