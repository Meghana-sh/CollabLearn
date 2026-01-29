const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Class = require('../models/Class');

// @route   GET /api/classes
// @desc    Get all classes
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { search, department, semester, year } = req.query;
    
    let query = {};

    if (search) {
      query.$or = [
        { courseCode: { $regex: search, $options: 'i' } },
        { courseName: { $regex: search, $options: 'i' } }
      ];
    }

    if (department) {
      query.department = { $regex: department, $options: 'i' };
    }

    if (semester) {
      query.semester = semester;
    }

    if (year) {
      query.year = parseInt(year);
    }

    const classes = await Class.find(query)
      .populate('enrolledStudents', 'name email major year')
      .sort({ courseCode: 1 });

    res.json(classes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/classes/:id
// @desc    Get class by ID
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id)
      .populate('enrolledStudents', 'name email major year profilePicture');

    if (!classData) {
      return res.status(404).json({ message: 'Class not found' });
    }

    res.json(classData);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/classes
// @desc    Create a new class
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { courseCode, courseName, department, semester, year, professor, description } = req.body;

    // Check if class already exists
    const existingClass = await Class.findOne({ 
      courseCode, 
      semester, 
      year 
    });

    if (existingClass) {
      return res.status(400).json({ message: 'Class already exists for this semester' });
    }

    const newClass = new Class({
      courseCode,
      courseName,
      department,
      semester,
      year,
      professor,
      description
    });

    await newClass.save();
    res.status(201).json(newClass);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/classes/:id/students
// @desc    Get all students in a class
// @access  Private
router.get('/:id/students', auth, async (req, res) => {
  try {
    const classData = await Class.findById(req.params.id)
      .populate('enrolledStudents', 'name email major year profilePicture bio');

    if (!classData) {
      return res.status(404).json({ message: 'Class not found' });
    }

    res.json(classData.enrolledStudents);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
