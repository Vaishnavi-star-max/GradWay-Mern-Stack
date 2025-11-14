const Application = require('../models/Application');

const getApplications = async (req, res) => {
  try {
    const apps = await Application.find({ userId: req.user.id }).sort({ deadline: 1 });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addApplication = async (req, res) => {
  try {
    const { courseName, collegeName, deadline } = req.body;
    if (!courseName || !collegeName || !deadline) return res.status(400).json({ message: 'courseName, collegeName and deadline required' });

    const app = await Application.create({
      userId: req.user.id,
      courseName,
      collegeName,
      deadline: new Date(deadline)
    });

    res.status(201).json(app);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const deleteApplication = async (req, res) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    if (String(app.userId) !== String(req.user.id)) return res.status(403).json({ message: 'Not authorized' });

    await app.remove();
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getApplications, addApplication, deleteApplication };
