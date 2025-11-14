const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getApplications, addApplication, deleteApplication } = require('../controllers/trackerController');

router.get('/', auth, getApplications);
router.post('/add', auth, addApplication);
router.delete('/:id', auth, deleteApplication);

module.exports = router;
