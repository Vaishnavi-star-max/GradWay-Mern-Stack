const College = require('../models/College');
const Course = require('../models/Course');

const getAll = async (req, res) => {
  try {
    const colleges = await College.find().populate('courses');
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getOne = async (req, res) => {
  try {
    const college = await College.findById(req.params.id).populate('courses');
    if (!college) return res.status(404).json({ message: 'College not found' });
    res.json(college);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// /api/colleges/filter?location=Delhi&minFees=10000&maxFees=50000
const filter = async (req, res) => {
  try {
    const { location, minFees, maxFees, minRanking, maxRanking } = req.query;
    const query = {};
    if (location) query.location = new RegExp(location, 'i');
    if (minFees || maxFees) query.fees = {};
    if (minFees) query.fees.$gte = Number(minFees);
    if (maxFees) query.fees.$lte = Number(maxFees);
    if (minRanking || maxRanking) query.ranking = {};
    if (minRanking) query.ranking.$gte = Number(minRanking);
    if (maxRanking) query.ranking.$lte = Number(maxRanking);

    const colleges = await College.find(query).populate('courses');
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const compareColleges = async (req, res) => {
  try {
    const ids = req.body.ids || [];
    const colleges = await College.find({ _id: { $in: ids } }).populate('courses');
    res.json(colleges);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAll, getOne, filter, compareColleges };
