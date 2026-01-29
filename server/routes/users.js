const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Class = require('../models/Class');

// @route   GET /api/users/profile/:id
// @desc    Get user profile by ID
// @access  Private
router.get('/profile/:id', auth, async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate('classes')
      .select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/users/profile
// @desc    Update user profile
// @access  Private
router.put('/profile', auth, async (req, res) => {
  try {
    const { name, major, year, bio, profilePicture } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { name, major, year, bio, profilePicture },
      { new: true, runValidators: true }
    ).select('-password');

    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/users/classes
// @desc    Add class to user profile
// @access  Private
router.post('/classes', auth, async (req, res) => {
  try {
    const { classId } = req.body;

    const classExists = await Class.findById(classId);
    if (!classExists) {
      return res.status(404).json({ message: 'Class not found' });
    }

    const user = await User.findById(req.user._id);
    
    if (user.classes.includes(classId)) {
      return res.status(400).json({ message: 'Class already added' });
    }

    user.classes.push(classId);
    await user.save();

    // Add user to class enrolled students
    classExists.enrolledStudents.push(user._id);
    await classExists.save();

    const updatedUser = await User.findById(req.user._id).populate('classes');
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/users/classes/:classId
// @desc    Remove class from user profile
// @access  Private
router.delete('/classes/:classId', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.classes = user.classes.filter(c => c.toString() !== req.params.classId);
    await user.save();

    // Remove user from class enrolled students
    await Class.findByIdAndUpdate(req.params.classId, {
      $pull: { enrolledStudents: user._id }
    });

    const updatedUser = await User.findById(req.user._id).populate('classes');
    res.json(updatedUser);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/users/search
// @desc    Search for users by class
// @access  Private
router.get('/search', auth, async (req, res) => {
  try {
    const { classId, name, major, year } = req.query;

    let query = { _id: { $ne: req.user._id } }; // Exclude current user

    if (classId) {
      query.classes = classId;
    }

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    if (major) {
      query.major = { $regex: major, $options: 'i' };
    }

    if (year) {
      query.year = year;
    }

    const users = await User.find(query)
      .populate('classes')
      .select('-password')
      .limit(50);

    res.json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
