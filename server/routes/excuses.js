const express = require('express');
const Excuse = require('../models/Excuse');  // Import the Excuse model
const router = express.Router();

// Create a new excuse
router.post('/', async (req, res) => {
  const { reason, category, rating, notes } = req.body;
  const newExcuse = new Excuse({ reason, category, rating, notes });

  try {
    await newExcuse.save();
    res.status(201).json(newExcuse);  // Return the created excuse
  } catch (error) {
    res.status(400).json({ message: 'Error creating excuse', error });
  }
});

// Get all excuses
router.get('/', async (req, res) => {
  try {
    const excuses = await Excuse.find();  // Retrieve all excuses
    res.json(excuses);  // Send the excuses as JSON
  } catch (error) {
    res.status(500).json({ message: 'Error fetching excuses', error });
  }
});

// Get a single excuse by ID
router.get('/:id', async (req, res) => {
  try {
    const excuse = await Excuse.findById(req.params.id);  // Find the excuse by ID
    if (!excuse) {
      return res.status(404).json({ message: 'Excuse not found' });
    }
    res.json(excuse);  // Return the excuse as JSON
  } catch (error) {
    res.status(500).json({ message: 'Error fetching excuse', error });
  }
});

// Update an excuse by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedExcuse = await Excuse.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedExcuse) {
      return res.status(404).json({ message: 'Excuse not found' });
    }
    res.json(updatedExcuse);  // Return the updated excuse
  } catch (error) {
    res.status(400).json({ message: 'Error updating excuse', error });
  }
});

// Delete an excuse by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedExcuse = await Excuse.findByIdAndDelete(req.params.id);
    if (!deletedExcuse) {
      return res.status(404).json({ message: 'Excuse not found' });
    }
    res.status(200).json({ message: 'Excuse deleted' });  // Return success message
  } catch (error) {
    res.status(400).json({ message: 'Error deleting excuse', error });
  }
});

module.exports = router;
