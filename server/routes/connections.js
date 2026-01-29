const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Connection = require('../models/Connection');
const User = require('../models/User');

// @route   POST /api/connections/request
// @desc    Send a connection request
// @access  Private
router.post('/request', auth, async (req, res) => {
  try {
    const { recipientId, message, sharedClasses } = req.body;

    if (req.user._id.toString() === recipientId) {
      return res.status(400).json({ message: 'Cannot send request to yourself' });
    }

    // Check if connection already exists
    const existingConnection = await Connection.findOne({
      $or: [
        { requester: req.user._id, recipient: recipientId },
        { requester: recipientId, recipient: req.user._id }
      ]
    });

    if (existingConnection) {
      return res.status(400).json({ message: 'Connection request already exists' });
    }

    const connection = new Connection({
      requester: req.user._id,
      recipient: recipientId,
      message,
      sharedClasses,
      status: 'pending'
    });

    await connection.save();

    const populatedConnection = await Connection.findById(connection._id)
      .populate('requester', 'name email profilePicture')
      .populate('recipient', 'name email profilePicture')
      .populate('sharedClasses');

    res.status(201).json(populatedConnection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/connections/received
// @desc    Get received connection requests
// @access  Private
router.get('/received', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      recipient: req.user._id,
      status: 'pending'
    })
      .populate('requester', 'name email profilePicture major year')
      .populate('sharedClasses')
      .sort({ createdAt: -1 });

    res.json(connections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/connections/sent
// @desc    Get sent connection requests
// @access  Private
router.get('/sent', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      requester: req.user._id
    })
      .populate('recipient', 'name email profilePicture major year')
      .populate('sharedClasses')
      .sort({ createdAt: -1 });

    res.json(connections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/connections
// @desc    Get all accepted connections
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const connections = await Connection.find({
      $or: [
        { requester: req.user._id, status: 'accepted' },
        { recipient: req.user._id, status: 'accepted' }
      ]
    })
      .populate('requester', 'name email profilePicture major year')
      .populate('recipient', 'name email profilePicture major year')
      .populate('sharedClasses')
      .sort({ updatedAt: -1 });

    res.json(connections);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/connections/:id/accept
// @desc    Accept a connection request
// @access  Private
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);

    if (!connection) {
      return res.status(404).json({ message: 'Connection not found' });
    }

    if (connection.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    connection.status = 'accepted';
    await connection.save();

    const populatedConnection = await Connection.findById(connection._id)
      .populate('requester', 'name email profilePicture')
      .populate('recipient', 'name email profilePicture')
      .populate('sharedClasses');

    res.json(populatedConnection);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/connections/:id/reject
// @desc    Reject a connection request
// @access  Private
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);

    if (!connection) {
      return res.status(404).json({ message: 'Connection not found' });
    }

    if (connection.recipient.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    connection.status = 'rejected';
    await connection.save();

    res.json({ message: 'Connection request rejected' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/connections/:id
// @desc    Delete a connection
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const connection = await Connection.findById(req.params.id);

    if (!connection) {
      return res.status(404).json({ message: 'Connection not found' });
    }

    if (
      connection.requester.toString() !== req.user._id.toString() &&
      connection.recipient.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await connection.deleteOne();
    res.json({ message: 'Connection deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
