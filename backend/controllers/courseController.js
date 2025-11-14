const Course = require('../models/Course');

const getAll = async (req, res) => {
  try {
    const courses = await Course.find().lean();
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getOne = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getByStream = async (req, res) => {
  try {
    const streamName = req.params.streamName;
    const courses = await Course.find({ stream: new RegExp(streamName, 'i') });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const compareCourses = async (req, res) => {
  try {
    const ids = req.body.ids || []; // expecting array of course _id or names
    const courses = await Course.find({ _id: { $in: ids } });
    res.json(courses);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAll, getOne, getByStream, compareCourses };
